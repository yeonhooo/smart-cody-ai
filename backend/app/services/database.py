from typing import List, Optional, Dict
from datetime import datetime
import uuid
from boto3.dynamodb.conditions import Key
from app.services.aws_mock import mock_aws_service
from app.schemas import (
    ItemCreate, ItemUpdate, ItemResponse,
    ConversationCreate, ConversationResponse,
    MessageCreate, MessageResponse
)
from app.models import ItemStatus, MessageRole


class DatabaseService:
    """DynamoDB를 사용한 데이터베이스 서비스"""
    
    def __init__(self):
        self.table = mock_aws_service.get_table()
    
    def _generate_id(self) -> str:
        """고유 ID 생성"""
        return str(uuid.uuid4())
    
    def _get_timestamp(self) -> str:
        """현재 타임스탬프 반환"""
        return datetime.utcnow().isoformat()
    
    # ===== Item CRUD Operations =====
    
    async def create_item(self, item: ItemCreate) -> ItemResponse:
        """항목 생성"""
        item_id = self._generate_id()
        timestamp = self._get_timestamp()
        
        item_data = {
            'PK': f'ITEM#{item_id}',
            'SK': f'METADATA',
            'id': item_id,
            'name': item.name,
            'description': item.description,
            'status': item.status.value,
            'created_at': timestamp,
            'updated_at': timestamp
        }
        
        self.table.put_item(Item=item_data)
        
        return ItemResponse(
            id=item_id,
            name=item.name,
            description=item.description,
            status=ItemStatus(item.status),
            created_at=timestamp,
            updated_at=timestamp
        )
    
    async def get_item(self, item_id: str) -> Optional[ItemResponse]:
        """항목 조회"""
        response = self.table.get_item(
            Key={'PK': f'ITEM#{item_id}', 'SK': 'METADATA'}
        )
        
        if 'Item' not in response:
            return None
        
        item = response['Item']
        return ItemResponse(
            id=item['id'],
            name=item['name'],
            description=item.get('description'),
            status=ItemStatus(item['status']),
            created_at=item['created_at'],
            updated_at=item['updated_at']
        )
    
    async def list_items(self, limit: int = 100) -> List[ItemResponse]:
        """항목 목록 조회"""
        response = self.table.scan(
            FilterExpression=Key('PK').begins_with('ITEM#'),
            Limit=limit
        )
        
        items = []
        for item_data in response.get('Items', []):
            if item_data.get('SK') == 'METADATA':
                items.append(ItemResponse(
                    id=item_data['id'],
                    name=item_data['name'],
                    description=item_data.get('description'),
                    status=ItemStatus(item_data['status']),
                    created_at=item_data['created_at'],
                    updated_at=item_data['updated_at']
                ))
        
        return items
    
    async def update_item(self, item_id: str, item_update: ItemUpdate) -> Optional[ItemResponse]:
        """항목 업데이트"""
        existing_item = await self.get_item(item_id)
        if not existing_item:
            return None
        
        update_expression = "SET updated_at = :updated_at"
        expression_values = {':updated_at': self._get_timestamp()}
        
        if item_update.name is not None:
            update_expression += ", #name = :name"
            expression_values[':name'] = item_update.name
        
        if item_update.description is not None:
            update_expression += ", description = :description"
            expression_values[':description'] = item_update.description
        
        if item_update.status is not None:
            update_expression += ", #status = :status"
            expression_values[':status'] = item_update.status.value
        
        self.table.update_item(
            Key={'PK': f'ITEM#{item_id}', 'SK': 'METADATA'},
            UpdateExpression=update_expression,
            ExpressionAttributeNames={'#name': 'name', '#status': 'status'},
            ExpressionAttributeValues=expression_values
        )
        
        return await self.get_item(item_id)
    
    async def delete_item(self, item_id: str) -> bool:
        """항목 삭제"""
        existing_item = await self.get_item(item_id)
        if not existing_item:
            return False
        
        self.table.delete_item(
            Key={'PK': f'ITEM#{item_id}', 'SK': 'METADATA'}
        )
        return True
    
    # ===== Conversation CRUD Operations =====
    
    async def create_conversation(self, conversation: ConversationCreate) -> ConversationResponse:
        """대화 생성"""
        conversation_id = self._generate_id()
        timestamp = self._get_timestamp()
        
        conversation_data = {
            'PK': f'CONV#{conversation_id}',
            'SK': 'METADATA',
            'id': conversation_id,
            'title': conversation.title,
            'created_at': timestamp,
            'updated_at': timestamp,
            'message_count': 0
        }
        
        self.table.put_item(Item=conversation_data)
        
        return ConversationResponse(
            id=conversation_id,
            title=conversation.title,
            created_at=timestamp,
            updated_at=timestamp,
            message_count=0
        )
    
    async def get_conversation(self, conversation_id: str) -> Optional[ConversationResponse]:
        """대화 조회"""
        response = self.table.get_item(
            Key={'PK': f'CONV#{conversation_id}', 'SK': 'METADATA'}
        )
        
        if 'Item' not in response:
            return None
        
        conv = response['Item']
        return ConversationResponse(
            id=conv['id'],
            title=conv['title'],
            created_at=conv['created_at'],
            updated_at=conv['updated_at'],
            message_count=conv.get('message_count', 0)
        )
    
    async def list_conversations(self, limit: int = 100) -> List[ConversationResponse]:
        """대화 목록 조회"""
        response = self.table.scan(
            FilterExpression=Key('PK').begins_with('CONV#'),
            Limit=limit
        )
        
        conversations = []
        for conv_data in response.get('Items', []):
            if conv_data.get('SK') == 'METADATA':
                conversations.append(ConversationResponse(
                    id=conv_data['id'],
                    title=conv_data['title'],
                    created_at=conv_data['created_at'],
                    updated_at=conv_data['updated_at'],
                    message_count=conv_data.get('message_count', 0)
                ))
        
        return sorted(conversations, key=lambda x: x.updated_at, reverse=True)
    
    async def delete_conversation(self, conversation_id: str) -> bool:
        """대화 삭제"""
        # 먼저 메시지들 삭제
        messages = await self.get_messages(conversation_id)
        for message in messages:
            self.table.delete_item(
                Key={'PK': f'CONV#{conversation_id}', 'SK': f'MSG#{message.id}'}
            )
        
        # 대화 메타데이터 삭제
        self.table.delete_item(
            Key={'PK': f'CONV#{conversation_id}', 'SK': 'METADATA'}
        )
        return True
    
    # ===== Message Operations =====
    
    async def create_message(self, conversation_id: str, message: MessageCreate) -> MessageResponse:
        """메시지 생성"""
        message_id = self._generate_id()
        timestamp = self._get_timestamp()
        
        message_data = {
            'PK': f'CONV#{conversation_id}',
            'SK': f'MSG#{message_id}',
            'id': message_id,
            'conversation_id': conversation_id,
            'content': message.content,
            'role': message.role.value,
            'timestamp': timestamp
        }
        
        self.table.put_item(Item=message_data)
        
        # 대화의 메시지 카운트 업데이트
        self.table.update_item(
            Key={'PK': f'CONV#{conversation_id}', 'SK': 'METADATA'},
            UpdateExpression='ADD message_count :inc SET updated_at = :updated_at',
            ExpressionAttributeValues={
                ':inc': 1,
                ':updated_at': timestamp
            }
        )
        
        return MessageResponse(
            id=message_id,
            conversation_id=conversation_id,
            content=message.content,
            role=message.role,
            timestamp=timestamp
        )
    
    async def get_messages(self, conversation_id: str) -> List[MessageResponse]:
        """대화의 메시지 목록 조회"""
        response = self.table.query(
            KeyConditionExpression=Key('PK').eq(f'CONV#{conversation_id}') & Key('SK').begins_with('MSG#')
        )
        
        messages = []
        for msg_data in response.get('Items', []):
            messages.append(MessageResponse(
                id=msg_data['id'],
                conversation_id=msg_data['conversation_id'],
                content=msg_data['content'],
                role=MessageRole(msg_data['role']),
                timestamp=msg_data['timestamp']
            ))
        
        return sorted(messages, key=lambda x: x.timestamp)


# 전역 데이터베이스 서비스 인스턴스
db_service = DatabaseService()
