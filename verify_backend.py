"""
Smart Cody AI - 백엔드 구조 검증 스크립트

이 스크립트는 FastAPI 애플리케이션의 구조를 검증합니다.
실제 서버를 실행하지 않고 코드 구조만 확인합니다.
"""

import sys
import importlib.util
from pathlib import Path

# 색상 출력
class Colors:
    GREEN = '\033[0;32m'
    RED = '\033[0;31m'
    YELLOW = '\033[1;33m'
    BLUE = '\033[0;34m'
    NC = '\033[0m'

def check_module(module_path: str, module_name: str) -> bool:
    """모듈을 동적으로 로드하여 검증"""
    try:
        spec = importlib.util.spec_from_file_location(module_name, module_path)
        if spec and spec.loader:
            module = importlib.util.module_from_spec(spec)
            sys.modules[module_name] = module
            spec.loader.exec_module(module)
            return True
    except Exception as e:
        print(f"  {Colors.RED}✗{Colors.NC} {module_name}: {str(e)}")
        return False
    return False

def main():
    print("=" * 50)
    print("Smart Cody AI - 백엔드 구조 검증")
    print("=" * 50)
    print()
    
    backend_dir = Path(__file__).parent / "backend"
    
    # 1. 모델 검증
    print(f"{Colors.BLUE}📋 모델 검증...{Colors.NC}")
    models_file = backend_dir / "app" / "models" / "__init__.py"
    if models_file.exists():
        content = models_file.read_text()
        if "MessageRole" in content and "ItemStatus" in content:
            print(f"  {Colors.GREEN}✓{Colors.NC} MessageRole enum 정의됨")
            print(f"  {Colors.GREEN}✓{Colors.NC} ItemStatus enum 정의됨")
        else:
            print(f"  {Colors.RED}✗{Colors.NC} 필수 enum이 정의되지 않음")
    
    print()
    
    # 2. 스키마 검증
    print(f"{Colors.BLUE}📋 스키마 검증...{Colors.NC}")
    schemas_file = backend_dir / "app" / "schemas" / "__init__.py"
    if schemas_file.exists():
        content = schemas_file.read_text()
        schemas = [
            "MessageCreate", "MessageResponse",
            "ConversationCreate", "ConversationResponse",
            "ItemCreate", "ItemUpdate", "ItemResponse",
            "ChatRequest", "ChatResponse"
        ]
        for schema in schemas:
            if schema in content:
                print(f"  {Colors.GREEN}✓{Colors.NC} {schema} 스키마 정의됨")
            else:
                print(f"  {Colors.RED}✗{Colors.NC} {schema} 스키마 누락")
    
    print()
    
    # 3. 서비스 검증
    print(f"{Colors.BLUE}🔧 서비스 검증...{Colors.NC}")
    
    services = [
        ("aws_mock.py", "MockAWSService"),
        ("database.py", "DatabaseService"),
        ("ai_assistant.py", "AIAssistantService")
    ]
    
    for service_file, service_class in services:
        file_path = backend_dir / "app" / "services" / service_file
        if file_path.exists():
            content = file_path.read_text()
            if f"class {service_class}" in content:
                print(f"  {Colors.GREEN}✓{Colors.NC} {service_class} 정의됨")
            else:
                print(f"  {Colors.RED}✗{Colors.NC} {service_class} 누락")
    
    print()
    
    # 4. 라우터 검증
    print(f"{Colors.BLUE}🛣️  라우터 검증...{Colors.NC}")
    
    # Items 라우터
    items_router = backend_dir / "app" / "routers" / "items.py"
    if items_router.exists():
        content = items_router.read_text()
        endpoints = [
            ("POST", "create_item"),
            ("GET", "list_items"),
            ("GET", "get_item"),
            ("PUT", "update_item"),
            ("DELETE", "delete_item")
        ]
        print(f"  Items 라우터:")
        for method, endpoint in endpoints:
            if f"async def {endpoint}" in content:
                print(f"    {Colors.GREEN}✓{Colors.NC} {method} /{endpoint}")
            else:
                print(f"    {Colors.RED}✗{Colors.NC} {method} /{endpoint} 누락")
    
    # Chat 라우터
    chat_router = backend_dir / "app" / "routers" / "chat.py"
    if chat_router.exists():
        content = chat_router.read_text()
        endpoints = [
            ("POST", "chat"),
            ("POST", "create_conversation"),
            ("GET", "list_conversations"),
            ("GET", "get_conversation"),
            ("GET", "get_conversation_messages"),
            ("DELETE", "delete_conversation")
        ]
        print(f"  Chat 라우터:")
        for method, endpoint in endpoints:
            if f"async def {endpoint}" in content:
                print(f"    {Colors.GREEN}✓{Colors.NC} {method} /{endpoint}")
            else:
                print(f"    {Colors.RED}✗{Colors.NC} {method} /{endpoint} 누락")
    
    print()
    
    # 5. 메인 앱 검증
    print(f"{Colors.BLUE}🚀 메인 애플리케이션 검증...{Colors.NC}")
    main_file = backend_dir / "app" / "main.py"
    if main_file.exists():
        content = main_file.read_text()
        checks = [
            ("FastAPI", "FastAPI 임포트"),
            ("CORSMiddleware", "CORS 미들웨어"),
            ("app = FastAPI", "FastAPI 앱 생성"),
            ("include_router", "라우터 등록"),
            ("lifespan", "Lifespan 이벤트"),
        ]
        for check, description in checks:
            if check in content:
                print(f"  {Colors.GREEN}✓{Colors.NC} {description}")
            else:
                print(f"  {Colors.RED}✗{Colors.NC} {description} 누락")
    
    print()
    
    # 6. CRUD 기능 검증
    print(f"{Colors.BLUE}📦 CRUD 기능 검증...{Colors.NC}")
    db_service = backend_dir / "app" / "services" / "database.py"
    if db_service.exists():
        content = db_service.read_text()
        crud_methods = [
            ("create_item", "Create"),
            ("get_item", "Read (단일)"),
            ("list_items", "Read (목록)"),
            ("update_item", "Update"),
            ("delete_item", "Delete"),
            ("create_conversation", "대화 생성"),
            ("get_messages", "메시지 조회")
        ]
        for method, description in crud_methods:
            if f"async def {method}" in content:
                print(f"  {Colors.GREEN}✓{Colors.NC} {description}: {method}")
            else:
                print(f"  {Colors.RED}✗{Colors.NC} {description}: {method} 누락")
    
    print()
    print("=" * 50)
    print(f"{Colors.GREEN}✓ 백엔드 구조 검증 완료!{Colors.NC}")
    print("=" * 50)
    print()
    print("다음 단계:")
    print("1. 가상 환경 생성 및 활성화")
    print("2. pip install -r requirements.txt")
    print("3. uvicorn app.main:app --reload")
    print()

if __name__ == "__main__":
    main()
