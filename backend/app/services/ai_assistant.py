import random
from typing import List
from app.schemas import MessageResponse
from app.models import MessageRole


class AIAssistantService:
    """AI 어시스턴트 서비스 (Mock 응답 생성)"""
    
    def __init__(self):
        self.responses = [
            "안녕하세요! 무엇을 도와드릴까요?",
            "네, 잘 이해했습니다. 더 자세히 설명해 주시겠어요?",
            "좋은 질문이네요! 제가 도와드리겠습니다.",
            "그것에 대해 더 알려드리겠습니다. 관련 정보를 찾고 있습니다.",
            "제 생각에는 여러 가지 방법이 있을 것 같습니다.",
            "이해하셨나요? 추가로 궁금한 점이 있으시면 말씀해 주세요.",
            "물론이죠! 기꺼이 도와드리겠습니다.",
            "흥미로운 주제네요. 더 자세히 논의해 볼까요?",
        ]
        
        self.greeting_keywords = ['안녕', '하이', 'hello', 'hi', '헬로']
        self.thanks_keywords = ['감사', '고마워', 'thanks', 'thank you']
    
    async def generate_response(self, user_message: str, conversation_history: List[MessageResponse] = None) -> str:
        """사용자 메시지에 대한 AI 응답 생성"""
        user_message_lower = user_message.lower()
        
        # 인사 메시지 처리
        if any(keyword in user_message_lower for keyword in self.greeting_keywords):
            return "안녕하세요! 스마트 코디 AI 어시스턴트입니다. 어떻게 도와드릴까요? 😊"
        
        # 감사 메시지 처리
        if any(keyword in user_message_lower for keyword in self.thanks_keywords):
            return "천만에요! 언제든지 도움이 필요하시면 말씀해 주세요. 😊"
        
        # 질문 패턴 감지
        if '?' in user_message or '뭐' in user_message or '어떻게' in user_message or '무엇' in user_message:
            responses = [
                f"'{user_message}'에 대한 답변을 드리겠습니다. 이것은 매우 흥미로운 질문이네요!",
                f"좋은 질문입니다! 제가 이해한 바로는, 여러 가지 접근 방법이 있습니다.",
                f"그에 대해 설명드리겠습니다. 우선 기본 개념부터 살펴볼까요?",
            ]
            return random.choice(responses)
        
        # CRUD 관련 키워드 감지
        crud_keywords = {
            '생성': "새로운 항목을 생성하시려면 오른쪽 '항목 관리' 섹션에서 '새 항목 추가' 버튼을 클릭하세요.",
            '삭제': "항목을 삭제하시려면 해당 항목의 삭제 버튼을 클릭하시면 됩니다.",
            '수정': "항목을 수정하시려면 수정하고자 하는 항목을 클릭한 후 내용을 변경하세요.",
            '조회': "모든 항목은 '항목 관리' 섹션에서 확인하실 수 있습니다.",
        }
        
        for keyword, response in crud_keywords.items():
            if keyword in user_message:
                return response
        
        # 대화 컨텍스트를 고려한 응답 생성
        if conversation_history and len(conversation_history) > 2:
            context_responses = [
                f"앞서 말씀하신 내용을 바탕으로, 제 의견은 이렇습니다...",
                f"우리가 지금까지 논의한 내용을 정리해보면...",
                f"좋은 대화를 나누고 있네요. 계속해서 말씀해 주세요.",
            ]
            return random.choice(context_responses)
        
        # 기본 응답
        return random.choice(self.responses)
    
    async def generate_summary(self, messages: List[MessageResponse]) -> str:
        """대화 요약 생성"""
        if not messages:
            return "아직 대화가 없습니다."
        
        user_messages = [msg for msg in messages if msg.role == MessageRole.USER]
        assistant_messages = [msg for msg in messages if msg.role == MessageRole.ASSISTANT]
        
        return f"이 대화에서 {len(user_messages)}개의 질문과 {len(assistant_messages)}개의 응답이 교환되었습니다."


# 전역 AI 어시스턴트 서비스 인스턴스
ai_service = AIAssistantService()
