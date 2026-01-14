"""
Smart Cody AI - 프론트엔드 구조 검증 스크립트

이 스크립트는 React 애플리케이션의 구조를 검증합니다.
"""

from pathlib import Path
import json

# 색상 출력
class Colors:
    GREEN = '\033[0;32m'
    RED = '\033[0;31m'
    YELLOW = '\033[1;33m'
    BLUE = '\033[0;34m'
    NC = '\033[0m'

def main():
    print("=" * 50)
    print("Smart Cody AI - 프론트엔드 구조 검증")
    print("=" * 50)
    print()
    
    frontend_dir = Path(__file__).parent / "frontend"
    
    # 1. package.json 검증
    print(f"{Colors.BLUE}📦 package.json 검증...{Colors.NC}")
    package_json = frontend_dir / "package.json"
    if package_json.exists():
        with open(package_json) as f:
            data = json.load(f)
        
        print(f"  {Colors.GREEN}✓{Colors.NC} 프로젝트명: {data.get('name', 'N/A')}")
        print(f"  {Colors.GREEN}✓{Colors.NC} 버전: {data.get('version', 'N/A')}")
        
        # 의존성 확인
        dependencies = data.get('dependencies', {})
        required_deps = ['react', 'react-dom', 'axios']
        print(f"\n  필수 의존성:")
        for dep in required_deps:
            if dep in dependencies:
                print(f"    {Colors.GREEN}✓{Colors.NC} {dep}: {dependencies[dep]}")
            else:
                print(f"    {Colors.RED}✗{Colors.NC} {dep} 누락")
        
        # 스크립트 확인
        scripts = data.get('scripts', {})
        print(f"\n  NPM 스크립트:")
        for script_name in ['dev', 'build', 'preview']:
            if script_name in scripts:
                print(f"    {Colors.GREEN}✓{Colors.NC} {script_name}: {scripts[script_name]}")
            else:
                print(f"    {Colors.RED}✗{Colors.NC} {script_name} 누락")
    
    print()
    
    # 2. 컴포넌트 검증
    print(f"{Colors.BLUE}🧩 컴포넌트 검증...{Colors.NC}")
    
    components = [
        ("App.jsx", ["ChatInterface", "ItemManager", "activeTab"]),
        ("ChatInterface.jsx", ["messages", "conversations", "chatAPI", "useState"]),
        ("ItemManager.jsx", ["items", "itemsAPI", "handleSubmit", "handleDelete"])
    ]
    
    for component_file, required_items in components:
        file_path = frontend_dir / "src" / ("components" if component_file != "App.jsx" else "") / component_file
        if component_file == "App.jsx":
            file_path = frontend_dir / "src" / component_file
        
        if file_path.exists():
            content = file_path.read_text()
            print(f"\n  {component_file}:")
            for item in required_items:
                if item in content:
                    print(f"    {Colors.GREEN}✓{Colors.NC} {item} 사용됨")
                else:
                    print(f"    {Colors.YELLOW}⚠{Colors.NC} {item} 누락 (선택사항일 수 있음)")
        else:
            print(f"\n  {Colors.RED}✗{Colors.NC} {component_file} 파일 누락")
    
    print()
    
    # 3. API 서비스 검증
    print(f"{Colors.BLUE}🌐 API 서비스 검증...{Colors.NC}")
    api_file = frontend_dir / "src" / "services" / "api.js"
    if api_file.exists():
        content = api_file.read_text()
        
        api_objects = [
            ("itemsAPI", ["getAll", "getById", "create", "update", "delete"]),
            ("chatAPI", ["sendMessage", "getConversations", "getMessages"])
        ]
        
        for api_name, methods in api_objects:
            print(f"\n  {api_name}:")
            for method in methods:
                if method in content:
                    print(f"    {Colors.GREEN}✓{Colors.NC} {method} 메서드")
                else:
                    print(f"    {Colors.RED}✗{Colors.NC} {method} 메서드 누락")
    else:
        print(f"  {Colors.RED}✗{Colors.NC} api.js 파일 누락")
    
    print()
    
    # 4. 스타일 검증
    print(f"{Colors.BLUE}🎨 스타일 파일 검증...{Colors.NC}")
    
    style_files = [
        ("App.css", [":root", "--primary-color", "button"]),
        ("ChatInterface.css", [".chat-interface", ".message", ".chat-input"]),
        ("ItemManager.css", [".item-manager", ".item-card", ".item-form"])
    ]
    
    for style_file, required_selectors in style_files:
        file_path = frontend_dir / "src" / "styles" / style_file
        if file_path.exists():
            content = file_path.read_text()
            print(f"\n  {style_file}:")
            for selector in required_selectors:
                if selector in content:
                    print(f"    {Colors.GREEN}✓{Colors.NC} {selector} 스타일")
                else:
                    print(f"    {Colors.RED}✗{Colors.NC} {selector} 스타일 누락")
        else:
            print(f"\n  {Colors.RED}✗{Colors.NC} {style_file} 파일 누락")
    
    print()
    
    # 5. 빌드 설정 검증
    print(f"{Colors.BLUE}⚙️  빌드 설정 검증...{Colors.NC}")
    
    config_files = [
        ("vite.config.js", ["defineConfig", "react", "server", "proxy"]),
        ("index.html", ["<div id=\"root\">", "<script type=\"module\""])
    ]
    
    for config_file, required_items in config_files:
        file_path = frontend_dir / config_file
        if file_path.exists():
            content = file_path.read_text()
            print(f"\n  {config_file}:")
            for item in required_items:
                if item in content:
                    print(f"    {Colors.GREEN}✓{Colors.NC} {item} 설정됨")
                else:
                    print(f"    {Colors.RED}✗{Colors.NC} {item} 누락")
        else:
            print(f"\n  {Colors.RED}✗{Colors.NC} {config_file} 파일 누락")
    
    print()
    
    # 6. UI 기능 검증
    print(f"{Colors.BLUE}🖥️  UI 기능 검증...{Colors.NC}")
    
    chat_interface = frontend_dir / "src" / "components" / "ChatInterface.jsx"
    if chat_interface.exists():
        content = chat_interface.read_text()
        features = [
            ("handleSendMessage", "메시지 전송 기능"),
            ("loadConversations", "대화 목록 로드"),
            ("handleDeleteConversation", "대화 삭제 기능"),
            ("handleNewConversation", "새 대화 생성"),
            ("scrollToBottom", "자동 스크롤")
        ]
        print(f"\n  ChatInterface 기능:")
        for feature, description in features:
            if feature in content:
                print(f"    {Colors.GREEN}✓{Colors.NC} {description}")
            else:
                print(f"    {Colors.RED}✗{Colors.NC} {description} 누락")
    
    item_manager = frontend_dir / "src" / "components" / "ItemManager.jsx"
    if item_manager.exists():
        content = item_manager.read_text()
        features = [
            ("handleSubmit", "항목 생성/수정"),
            ("handleEdit", "항목 수정 준비"),
            ("handleDelete", "항목 삭제"),
            ("loadItems", "항목 목록 로드"),
            ("getStatusBadge", "상태 배지 표시")
        ]
        print(f"\n  ItemManager 기능:")
        for feature, description in features:
            if feature in content:
                print(f"    {Colors.GREEN}✓{Colors.NC} {description}")
            else:
                print(f"    {Colors.RED}✗{Colors.NC} {description} 누락")
    
    print()
    
    # 7. 반응형 디자인 검증
    print(f"{Colors.BLUE}📱 반응형 디자인 검증...{Colors.NC}")
    
    for style_file in ["ChatInterface.css", "ItemManager.css"]:
        file_path = frontend_dir / "src" / "styles" / style_file
        if file_path.exists():
            content = file_path.read_text()
            if "@media" in content and "max-width" in content:
                print(f"  {Colors.GREEN}✓{Colors.NC} {style_file}: 미디어 쿼리 사용됨")
            else:
                print(f"  {Colors.YELLOW}⚠{Colors.NC} {style_file}: 미디어 쿼리 없음")
    
    print()
    print("=" * 50)
    print(f"{Colors.GREEN}✓ 프론트엔드 구조 검증 완료!{Colors.NC}")
    print("=" * 50)
    print()
    print("다음 단계:")
    print("1. cd frontend")
    print("2. npm install")
    print("3. npm run dev")
    print()

if __name__ == "__main__":
    main()
