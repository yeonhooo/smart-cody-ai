#!/bin/bash

echo "==================================="
echo "Smart Cody AI - 프로젝트 검증"
echo "==================================="
echo ""

# 색상 정의
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# 백엔드 파일 확인
echo "📦 백엔드 파일 확인..."
backend_files=(
  "backend/requirements.txt"
  "backend/app/__init__.py"
  "backend/app/main.py"
  "backend/app/models/__init__.py"
  "backend/app/schemas/__init__.py"
  "backend/app/services/__init__.py"
  "backend/app/services/aws_mock.py"
  "backend/app/services/database.py"
  "backend/app/services/ai_assistant.py"
  "backend/app/routers/__init__.py"
  "backend/app/routers/items.py"
  "backend/app/routers/chat.py"
)

missing_backend=0
for file in "${backend_files[@]}"; do
  if [ -f "$file" ]; then
    echo -e "  ${GREEN}✓${NC} $file"
  else
    echo -e "  ${RED}✗${NC} $file (누락)"
    ((missing_backend++))
  fi
done

echo ""

# 프론트엔드 파일 확인
echo "📦 프론트엔드 파일 확인..."
frontend_files=(
  "frontend/package.json"
  "frontend/vite.config.js"
  "frontend/index.html"
  "frontend/src/main.jsx"
  "frontend/src/App.jsx"
  "frontend/src/components/ChatInterface.jsx"
  "frontend/src/components/ItemManager.jsx"
  "frontend/src/services/api.js"
  "frontend/src/styles/App.css"
  "frontend/src/styles/ChatInterface.css"
  "frontend/src/styles/ItemManager.css"
)

missing_frontend=0
for file in "${frontend_files[@]}"; do
  if [ -f "$file" ]; then
    echo -e "  ${GREEN}✓${NC} $file"
  else
    echo -e "  ${RED}✗${NC} $file (누락)"
    ((missing_frontend++))
  fi
done

echo ""

# 문서 파일 확인
echo "📦 문서 파일 확인..."
doc_files=(
  "README.md"
  ".gitignore"
)

missing_docs=0
for file in "${doc_files[@]}"; do
  if [ -f "$file" ]; then
    echo -e "  ${GREEN}✓${NC} $file"
  else
    echo -e "  ${RED}✗${NC} $file (누락)"
    ((missing_docs++))
  fi
done

echo ""
echo "==================================="
echo "검증 결과 요약"
echo "==================================="

total_missing=$((missing_backend + missing_frontend + missing_docs))

if [ $total_missing -eq 0 ]; then
  echo -e "${GREEN}✓ 모든 파일이 정상적으로 생성되었습니다!${NC}"
else
  echo -e "${RED}✗ $total_missing 개의 파일이 누락되었습니다.${NC}"
  echo "  - 백엔드: $missing_backend 개"
  echo "  - 프론트엔드: $missing_frontend 개"
  echo "  - 문서: $missing_docs 개"
fi

echo ""

# 백엔드 구조 검증
echo "🔍 백엔드 코드 구조 검증..."
if command -v python3 &> /dev/null; then
  echo "  Python 버전: $(python3 --version)"
  
  # Python 문법 검사
  cd backend
  errors=0
  for pyfile in $(find app -name "*.py"); do
    if ! python3 -m py_compile "$pyfile" 2>/dev/null; then
      echo -e "  ${RED}✗${NC} $pyfile (문법 오류)"
      ((errors++))
    fi
  done
  cd ..
  
  if [ $errors -eq 0 ]; then
    echo -e "  ${GREEN}✓${NC} Python 문법 검사 통과"
  else
    echo -e "  ${YELLOW}⚠${NC} $errors 개의 Python 파일에 문법 오류가 있습니다."
  fi
else
  echo -e "  ${YELLOW}⚠${NC} Python3가 설치되어 있지 않습니다."
fi

echo ""

# 프론트엔드 구조 검증
echo "🔍 프론트엔드 코드 구조 검증..."
if [ -f "frontend/package.json" ]; then
  echo -e "  ${GREEN}✓${NC} package.json 존재"
  
  # package.json 유효성 검사
  if command -v python3 &> /dev/null; then
    if python3 -c "import json; json.load(open('frontend/package.json'))" 2>/dev/null; then
      echo -e "  ${GREEN}✓${NC} package.json 형식 유효"
    else
      echo -e "  ${RED}✗${NC} package.json 형식 오류"
    fi
  fi
fi

echo ""
echo "==================================="
echo "프로젝트 통계"
echo "==================================="

# 파일 개수 세기
py_files=$(find backend -name "*.py" 2>/dev/null | wc -l)
jsx_files=$(find frontend/src -name "*.jsx" 2>/dev/null | wc -l)
js_files=$(find frontend/src -name "*.js" 2>/dev/null | wc -l)
css_files=$(find frontend/src -name "*.css" 2>/dev/null | wc -l)

echo "  Python 파일: $py_files 개"
echo "  JSX 파일: $jsx_files 개"
echo "  JS 파일: $js_files 개"
echo "  CSS 파일: $css_files 개"

# 코드 라인 수
if command -v wc &> /dev/null; then
  py_lines=$(find backend -name "*.py" -exec cat {} \; 2>/dev/null | wc -l)
  jsx_lines=$(find frontend/src -name "*.jsx" -exec cat {} \; 2>/dev/null | wc -l)
  js_lines=$(find frontend/src -name "*.js" -exec cat {} \; 2>/dev/null | wc -l)
  css_lines=$(find frontend/src -name "*.css" -exec cat {} \; 2>/dev/null | wc -l)
  
  echo ""
  echo "  Python 코드: $py_lines 줄"
  echo "  JSX 코드: $jsx_lines 줄"
  echo "  JS 코드: $js_lines 줄"
  echo "  CSS 코드: $css_lines 줄"
  
  total_lines=$((py_lines + jsx_lines + js_lines + css_lines))
  echo "  ─────────────────"
  echo "  전체: $total_lines 줄"
fi

echo ""
echo "==================================="
echo "다음 단계"
echo "==================================="
echo ""
echo "1. 백엔드 실행:"
echo "   cd backend"
echo "   python3 -m venv venv"
echo "   source venv/bin/activate  # Windows: venv\\Scripts\\activate"
echo "   pip install -r requirements.txt"
echo "   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"
echo ""
echo "2. 프론트엔드 실행:"
echo "   cd frontend"
echo "   npm install"
echo "   npm run dev"
echo ""
echo "3. 접속:"
echo "   - 프론트엔드: http://localhost:5173"
echo "   - API 문서: http://localhost:8000/docs"
echo ""
echo "==================================="
