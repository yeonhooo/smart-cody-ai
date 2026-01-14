from fastapi import APIRouter, HTTPException, status
from typing import List
from app.schemas import (
    ConversationCreate, ConversationResponse,
    MessageCreate, MessageResponse,
    ChatRequest, ChatResponse
)
from app.services.database import db_service
from app.services.ai_assistant import ai_service
from app.models import MessageRole

router = APIRouter(prefix="/api/chat", tags=["chat"])


@router.post("/", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """AI와 대화하기"""
    try:
        # 대화가 없으면 새로 생성
        if not request.conversation_id:
            conversation = await db_service.create_conversation(
                ConversationCreate(title=f"대화 - {request.message[:30]}...")
            )
            conversation_id = conversation.id
        else:
            conversation_id = request.conversation_id
            # 대화 존재 확인
            existing_conv = await db_service.get_conversation(conversation_id)
            if not existing_conv:
                raise HTTPException(status_code=404, detail="대화를 찾을 수 없습니다")
        
        # 사용자 메시지 저장
        user_message = await db_service.create_message(
            conversation_id,
            MessageCreate(content=request.message, role=MessageRole.USER)
        )
        
        # 대화 히스토리 가져오기
        conversation_history = await db_service.get_messages(conversation_id)
        
        # AI 응답 생성
        ai_response_text = await ai_service.generate_response(
            request.message, 
            conversation_history
        )
        
        # AI 응답 저장
        ai_message = await db_service.create_message(
            conversation_id,
            MessageCreate(content=ai_response_text, role=MessageRole.ASSISTANT)
        )
        
        return ChatResponse(
            response=ai_response_text,
            conversation_id=conversation_id,
            message_id=ai_message.id
        )
    
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"대화 처리 중 오류 발생: {str(e)}")


@router.post("/conversations", response_model=ConversationResponse, status_code=status.HTTP_201_CREATED)
async def create_conversation(conversation: ConversationCreate):
    """새 대화 생성"""
    try:
        return await db_service.create_conversation(conversation)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"대화 생성 중 오류 발생: {str(e)}")


@router.get("/conversations", response_model=List[ConversationResponse])
async def list_conversations(limit: int = 100):
    """대화 목록 조회"""
    try:
        return await db_service.list_conversations(limit=limit)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"대화 목록 조회 중 오류 발생: {str(e)}")


@router.get("/conversations/{conversation_id}", response_model=ConversationResponse)
async def get_conversation(conversation_id: str):
    """특정 대화 조회"""
    conversation = await db_service.get_conversation(conversation_id)
    if not conversation:
        raise HTTPException(status_code=404, detail="대화를 찾을 수 없습니다")
    return conversation


@router.get("/conversations/{conversation_id}/messages", response_model=List[MessageResponse])
async def get_conversation_messages(conversation_id: str):
    """대화의 메시지 목록 조회"""
    # 대화 존재 확인
    conversation = await db_service.get_conversation(conversation_id)
    if not conversation:
        raise HTTPException(status_code=404, detail="대화를 찾을 수 없습니다")
    
    try:
        return await db_service.get_messages(conversation_id)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"메시지 조회 중 오류 발생: {str(e)}")


@router.delete("/conversations/{conversation_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_conversation(conversation_id: str):
    """대화 삭제"""
    conversation = await db_service.get_conversation(conversation_id)
    if not conversation:
        raise HTTPException(status_code=404, detail="대화를 찾을 수 없습니다")
    
    success = await db_service.delete_conversation(conversation_id)
    if not success:
        raise HTTPException(status_code=500, detail="대화 삭제 중 오류 발생")
    return None
