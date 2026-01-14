# 🤖 Smart Cody AI - AI 어시스턴트 플랫폼

FastAPI 백엔드와 React 프론트엔드를 사용한 AI 어시스턴트 애플리케이션입니다. Mock AWS 서비스(DynamoDB, S3)를 사용하여 완전한 CRUD 기능을 제공합니다.

## 📋 목차

- [프로젝트 개요](#프로젝트-개요)
- [주요 기능](#주요-기능)
- [기술 스택](#기술-스택)
- [프로젝트 구조](#프로젝트-구조)
- [설치 및 실행](#설치-및-실행)
- [API 문서](#api-문서)
- [사용 방법](#사용-방법)

## 프로젝트 개요

Smart Cody AI는 사용자와 AI가 대화할 수 있는 인터페이스와 항목 관리 기능을 제공하는 풀스택 웹 애플리케이션입니다. 모든 데이터는 Mock AWS DynamoDB를 통해 관리되며, 실제 AWS 서비스 없이도 완전한 기능을 테스트할 수 있습니다.

### 주요 기능

#### 🤖 AI 어시스턴트
- **대화형 인터페이스**: 실시간 채팅 UI
- **대화 관리**: 여러 대화 세션 생성 및 관리
- **메시지 히스토리**: 모든 대화 내용 저장 및 조회
- **컨텍스트 인식**: 대화 맥락을 고려한 응답 생성

#### 📋 항목 관리 (CRUD)
- **생성(Create)**: 새로운 항목 추가
- **읽기(Read)**: 항목 목록 조회 및 상세 정보 확인
- **업데이트(Update)**: 항목 정보 수정
- **삭제(Delete)**: 항목 제거

#### 🔧 기술적 특징
- **Mock AWS 서비스**: moto 라이브러리를 사용한 DynamoDB 및 S3 모킹
- **RESTful API**: 표준 HTTP 메서드를 사용한 API 설계
- **자동 API 문서**: FastAPI의 Swagger UI 제공
- **CORS 지원**: 프론트엔드-백엔드 통신 허용
- **반응형 디자인**: 모바일 및 데스크톱 환경 지원

## 기술 스택

### 백엔드
- **FastAPI** 0.109.0 - 고성능 Python 웹 프레임워크
- **Uvicorn** 0.27.0 - ASGI 서버
- **Pydantic** 2.5.3 - 데이터 검증
- **boto3** 1.34.34 - AWS SDK
- **moto** 5.0.0 - AWS 서비스 모킹

### 프론트엔드
- **React** 18.2.0 - UI 라이브러리
- **Vite** 5.0.11 - 빌드 도구
- **Axios** 1.6.5 - HTTP 클라이언트
- **CSS3** - 스타일링 (CSS Variables, Animations)

## 프로젝트 구조

```
smart-cody-ai/
├── backend/                    # FastAPI 백엔드
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py            # FastAPI 애플리케이션 엔트리포인트
│   │   ├── models/            # 데이터 모델 (Enums)
│   │   │   └── __init__.py
│   │   ├── schemas/           # Pydantic 스키마
│   │   │   └── __init__.py
│   │   ├── services/          # 비즈니스 로직
│   │   │   ├── __init__.py
│   │   │   ├── aws_mock.py    # Mock AWS 서비스
│   │   │   ├── database.py    # DynamoDB 서비스
│   │   │   └── ai_assistant.py # AI 응답 생성
│   │   └── routers/           # API 엔드포인트
│   │       ├── __init__.py
│   │       ├── items.py       # 항목 관리 API
│   │       └── chat.py        # 채팅 API
│   └── requirements.txt        # Python 의존성
│
├── frontend/                   # React 프론트엔드
│   ├── public/                # 정적 파일
│   ├── src/
│   │   ├── components/        # React 컴포넌트
│   │   │   ├── ChatInterface.jsx
│   │   │   └── ItemManager.jsx
│   │   ├── services/          # API 서비스
│   │   │   └── api.js
│   │   ├── styles/            # CSS 파일
│   │   │   ├── App.css
│   │   │   ├── ChatInterface.css
│   │   │   └── ItemManager.css
│   │   ├── App.jsx            # 메인 App 컴포넌트
│   │   └── main.jsx           # 엔트리포인트
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 설치 및 실행

### 사전 요구사항

- Python 3.8 이상
- Node.js 18 이상
- npm 또는 yarn

### 백엔드 설치 및 실행

1. **백엔드 디렉토리로 이동**
   ```bash
   cd backend
   ```

2. **가상 환경 생성 (권장)**
   ```bash
   python -m venv venv
   
   # Windows
   venv\Scripts\activate
   
   # macOS/Linux
   source venv/bin/activate
   ```

3. **의존성 설치**
   ```bash
   pip install -r requirements.txt
   ```

4. **서버 실행**
   ```bash
   # 방법 1: uvicorn 직접 실행
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   
   # 방법 2: Python 모듈로 실행
   python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

5. **API 문서 확인**
   - Swagger UI: http://localhost:8000/docs
   - ReDoc: http://localhost:8000/redoc

### 프론트엔드 설치 및 실행

1. **프론트엔드 디렉토리로 이동**
   ```bash
   cd frontend
   ```

2. **의존성 설치**
   ```bash
   npm install
   # 또는
   yarn install
   ```

3. **개발 서버 실행**
   ```bash
   npm run dev
   # 또는
   yarn dev
   ```

4. **브라우저에서 열기**
   ```
   http://localhost:5173
   ```

### 전체 시스템 실행

**터미널 1 - 백엔드:**
```bash
cd backend
source venv/bin/activate  # Windows: venv\Scripts\activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**터미널 2 - 프론트엔드:**
```bash
cd frontend
npm run dev
```

## API 문서

### 기본 정보
- **Base URL**: `http://localhost:8000`
- **API Prefix**: `/api`

### 항목 관리 API (Items)

#### 📌 모든 항목 조회
```http
GET /api/items
```
**Query Parameters:**
- `limit` (optional): 최대 조회 개수 (기본값: 100)

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "항목 이름",
    "description": "항목 설명",
    "status": "active",
    "created_at": "2024-01-01T00:00:00",
    "updated_at": "2024-01-01T00:00:00"
  }
]
```

#### 📌 항목 생성
```http
POST /api/items
```
**Request Body:**
```json
{
  "name": "항목 이름",
  "description": "항목 설명 (선택)",
  "status": "active"
}
```

**Status Values:**
- `active` - 활성
- `inactive` - 비활성
- `archived` - 보관됨

#### 📌 특정 항목 조회
```http
GET /api/items/{item_id}
```

#### 📌 항목 업데이트
```http
PUT /api/items/{item_id}
```
**Request Body:** (모든 필드 선택적)
```json
{
  "name": "수정된 이름",
  "description": "수정된 설명",
  "status": "inactive"
}
```

#### 📌 항목 삭제
```http
DELETE /api/items/{item_id}
```

### 채팅 API (Chat)

#### 📌 메시지 보내기
```http
POST /api/chat
```
**Request Body:**
```json
{
  "message": "사용자 메시지",
  "conversation_id": "uuid (선택, 없으면 새 대화 생성)"
}
```

**Response:**
```json
{
  "response": "AI 응답",
  "conversation_id": "uuid",
  "message_id": "uuid"
}
```

#### 📌 대화 목록 조회
```http
GET /api/chat/conversations
```

#### 📌 특정 대화 조회
```http
GET /api/chat/conversations/{conversation_id}
```

#### 📌 대화의 메시지 조회
```http
GET /api/chat/conversations/{conversation_id}/messages
```

**Response:**
```json
[
  {
    "id": "uuid",
    "conversation_id": "uuid",
    "content": "메시지 내용",
    "role": "user",
    "timestamp": "2024-01-01T00:00:00"
  }
]
```

**Message Roles:**
- `user` - 사용자 메시지
- `assistant` - AI 응답
- `system` - 시스템 메시지

#### 📌 대화 삭제
```http
DELETE /api/chat/conversations/{conversation_id}
```

### 헬스 체크

#### 📌 서버 상태 확인
```http
GET /api/health
```

**Response:**
```json
{
  "status": "healthy",
  "service": "Smart Cody AI API",
  "mock_services": ["DynamoDB", "S3"]
}
```

## 사용 방법

### AI 어시스턴트 사용하기

1. **새 대화 시작**
   - 좌측 사이드바에서 "새 대화" 버튼 클릭
   - 또는 바로 메시지 입력

2. **메시지 보내기**
   - 하단 입력창에 메시지 입력
   - Enter 또는 전송 버튼 클릭

3. **대화 관리**
   - 좌측에서 이전 대화 선택하여 이어서 대화 가능
   - 각 대화 옆 × 버튼으로 삭제

4. **AI 응답 예시**
   - 인사: "안녕하세요!"
   - 질문: "어떻게 사용하나요?"
   - CRUD 관련: "항목을 생성하려면?"

### 항목 관리 사용하기

1. **항목 생성**
   - "새 항목 추가" 버튼 클릭
   - 이름, 설명, 상태 입력
   - "생성" 버튼 클릭

2. **항목 조회**
   - 항목 목록이 카드 형태로 표시됨
   - 각 카드에서 상세 정보 확인

3. **항목 수정**
   - 항목 카드의 "수정" 버튼 클릭
   - 내용 수정 후 "수정" 버튼 클릭

4. **항목 삭제**
   - 항목 카드의 "삭제" 버튼 클릭
   - 확인 후 삭제

### Mock AWS 서비스 사용 방법

이 프로젝트는 **moto** 라이브러리를 사용하여 AWS 서비스를 모킹합니다.

#### 특징:
- ✅ 실제 AWS 계정 불필요
- ✅ 로컬 환경에서 완전한 기능 테스트
- ✅ 비용 없이 개발 및 테스트 가능
- ✅ 네트워크 연결 불필요

#### 자동 시작:
FastAPI 서버 시작 시 자동으로 Mock AWS 서비스가 시작됩니다.

```
🚀 Mock AWS 서비스 시작 중...
✅ Mock AWS 서비스 시작 완료
```

#### 사용되는 Mock 서비스:
- **DynamoDB**: 모든 데이터 저장 (대화, 메시지, 항목)
- **S3**: 파일 저장 기능 (향후 확장 가능)

#### 데이터 영속성:
Mock 서비스는 메모리에서 실행되므로, 서버를 재시작하면 데이터가 초기화됩니다.

## 테스트

### 백엔드 테스트

```bash
cd backend
pytest
```

### API 테스트 (수동)

```bash
# 헬스 체크
curl http://localhost:8000/api/health

# 항목 생성
curl -X POST http://localhost:8000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"테스트 항목","description":"테스트 설명","status":"active"}'

# 항목 조회
curl http://localhost:8000/api/items

# 메시지 보내기
curl -X POST http://localhost:8000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"안녕하세요!"}'
```

## 문제 해결

### 백엔드 문제

**포트 8000이 이미 사용 중인 경우:**
```bash
# 다른 포트로 실행
uvicorn app.main:app --reload --port 8001
```

**Mock AWS 서비스 오류:**
- boto3, moto 패키지가 올바르게 설치되었는지 확인
- `pip install -r requirements.txt --upgrade`

### 프론트엔드 문제

**CORS 오류:**
- 백엔드가 실행 중인지 확인
- 백엔드의 CORS 설정이 프론트엔드 URL을 포함하는지 확인

**API 연결 실패:**
- 백엔드 URL이 올바른지 확인 (기본값: http://localhost:8000)
- 환경 변수 `VITE_API_URL` 설정 가능

## 향후 개선 사항

- [ ] 실제 AI 모델 통합 (OpenAI GPT, Google Gemini 등)
- [ ] 사용자 인증 및 권한 관리
- [ ] 파일 업로드 기능 (S3 사용)
- [ ] 실시간 알림 (WebSocket)
- [ ] 데이터 영속성 (실제 데이터베이스)
- [ ] 다국어 지원
- [ ] 테마 전환 (다크 모드)
- [ ] 고급 검색 및 필터링

## 라이선스

이 프로젝트는 교육 및 시연 목적으로 제작되었습니다.

## 기여

버그 리포트나 기능 제안은 이슈로 등록해 주세요!

---

**Made with ❤️ using FastAPI and React**
