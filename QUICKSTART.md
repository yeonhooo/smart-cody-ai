# 🚀 Smart Cody AI - 빠른 시작 가이드

이 가이드는 프로젝트를 최대한 빠르게 실행하는 방법을 안내합니다.

## 📋 사전 요구사항

- **Python 3.8+** 설치됨
- **Node.js 18+** 설치됨
- **터미널** 2개 (백엔드용 1개, 프론트엔드용 1개)

## ⚡ 5분 안에 실행하기

### 1단계: 저장소 이동

```bash
cd /projects/sandbox/smart-cody-ai
```

### 2단계: 백엔드 실행 (터미널 1)

```bash
# 백엔드 디렉토리로 이동
cd backend

# 가상 환경 생성
python3 -m venv venv

# 가상 환경 활성화
# macOS/Linux:
source venv/bin/activate
# Windows:
# venv\Scripts\activate

# 의존성 설치
pip install -r requirements.txt

# 서버 실행
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**✅ 성공 확인**: 터미널에 다음 메시지가 표시되어야 합니다:
```
🚀 Mock AWS 서비스 시작 중...
✅ Mock AWS 서비스 시작 완료
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### 3단계: 프론트엔드 실행 (터미널 2)

```bash
# 새 터미널을 열고 프론트엔드 디렉토리로 이동
cd /projects/sandbox/smart-cody-ai/frontend

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

**✅ 성공 확인**: 터미널에 다음과 같은 메시지가 표시되어야 합니다:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  press h + enter to show help
```

### 4단계: 브라우저에서 열기

1. **프론트엔드**: http://localhost:5173
2. **API 문서**: http://localhost:8000/docs

## 🎯 첫 번째 테스트

### AI 어시스턴트 사용해보기

1. 브라우저에서 http://localhost:5173 열기
2. "AI 어시스턴트" 탭 선택 (기본값)
3. 메시지 입력: "안녕하세요!"
4. 전송 버튼 클릭 또는 Enter
5. ✅ AI 응답이 표시되면 성공!

### 항목 생성해보기

1. "항목 관리" 탭 클릭
2. "새 항목 추가" 버튼 클릭
3. 정보 입력:
   - 이름: "첫 번째 항목"
   - 설명: "테스트 항목입니다"
   - 상태: "활성"
4. "생성" 버튼 클릭
5. ✅ 항목 카드가 표시되면 성공!

## 🛠️ 문제 해결

### 백엔드가 실행되지 않는 경우

**문제**: `python: command not found` 또는 `python3: command not found`
```bash
# Python 설치 확인
python3 --version
# 또는
python --version

# 설치되지 않은 경우 설치 필요
# macOS: brew install python3
# Ubuntu/Debian: sudo apt install python3 python3-pip
# Windows: python.org에서 다운로드
```

**문제**: 포트 8000이 이미 사용 중
```bash
# 다른 포트로 실행
uvicorn app.main:app --reload --host 0.0.0.0 --port 8001
```

**문제**: 의존성 설치 실패
```bash
# pip 업그레이드
pip install --upgrade pip
# 재시도
pip install -r requirements.txt
```

### 프론트엔드가 실행되지 않는 경우

**문제**: `npm: command not found`
```bash
# Node.js 설치 확인
node --version
npm --version

# 설치되지 않은 경우 설치 필요
# nodejs.org에서 다운로드
```

**문제**: `EADDRINUSE` 오류 (포트 5173 사용 중)
```bash
# vite.config.js에서 포트 변경하거나
# 기존 프로세스 종료 후 재시도
```

**문제**: 의존성 설치 실패
```bash
# npm 캐시 정리
npm cache clean --force
# node_modules 삭제 후 재설치
rm -rf node_modules
npm install
```

### CORS 오류가 발생하는 경우

**증상**: 브라우저 콘솔에 CORS 관련 오류
**해결**:
1. 백엔드가 실행 중인지 확인
2. 백엔드가 http://localhost:8000 에서 실행되는지 확인
3. 브라우저를 새로고침

## 📚 다음 단계

### 더 자세히 알아보기

1. **README.md** - 전체 프로젝트 문서
2. **TESTING.md** - 상세한 테스트 가이드
3. **API 문서** - http://localhost:8000/docs

### 기능 탐색하기

#### AI 어시스턴트
- 여러 메시지 주고받기
- 새 대화 시작하기
- 대화 전환하기
- 대화 삭제하기

#### 항목 관리
- 여러 항목 생성하기
- 항목 수정하기
- 상태 변경하기
- 항목 삭제하기

### API 직접 테스트

Swagger UI (http://localhost:8000/docs)에서:
1. 엔드포인트 선택
2. "Try it out" 클릭
3. 파라미터 입력
4. "Execute" 클릭
5. 응답 확인

## 🎨 주요 기능

### ✅ 구현된 기능
- ✅ AI 어시스턴트 채팅 인터페이스
- ✅ 항목 관리 (CRUD)
- ✅ Mock AWS 서비스 (DynamoDB, S3)
- ✅ RESTful API
- ✅ 자동 API 문서 (Swagger)
- ✅ 반응형 디자인
- ✅ 실시간 UI 업데이트

### 🔜 향후 개선 사항
- 실제 AI 모델 통합
- 사용자 인증
- 파일 업로드
- 실시간 알림
- 데이터 영속성

## 💡 팁

### 개발 팁
- 백엔드 코드 수정 시 자동 재시작 (--reload 플래그)
- 프론트엔드 코드 수정 시 자동 새로고침 (Vite HMR)
- 브라우저 개발자 도구로 네트워크 요청 확인

### 성능 팁
- Mock 서비스는 메모리 기반 (빠르지만 재시작 시 데이터 손실)
- 개발 환경에서만 사용 권장

## 📞 지원

문제가 발생하면:
1. 터미널의 오류 메시지 확인
2. 브라우저 콘솔 확인 (F12)
3. README.md의 문제 해결 섹션 참고
4. GitHub Issues에 문의

---

**즐거운 개발 되세요!** 🚀
