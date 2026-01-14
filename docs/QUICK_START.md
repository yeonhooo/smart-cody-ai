# Quick Start Guide

## 빠른 시작

### 1. 환경 설정

#### 필수 요구사항
- **Node.js**: 18.0.0 이상
- **npm**: 9.0.0 이상

버전 확인:
```bash
node --version
npm --version
```

### 2. 설치

```bash
# 프로젝트 폴더로 이동
cd smart-cody-ai

# 의존성 설치
npm install
```

### 3. 실행

#### 개발 모드
```bash
npm run dev
```

브라우저에서 http://localhost:3000 접속

#### 프로덕션 모드
```bash
# 빌드
npm run build

# 실행
npm start
```

### 4. 데모 시나리오

#### 시나리오 1: 메인 대시보드
1. 앱 실행 후 홈페이지 확인
2. 오늘/내일/예정 방문 통계 확인
3. 방문 일정 카드 클릭

#### 시나리오 2: 고객 상세 - AI 분석
1. 김민준 고객 카드 클릭
2. "AI 분석" 탭 클릭
3. AI 예측 결과 확인
4. 추천 부품 확인
5. 상담 스크립트 확인

#### 시나리오 3: 음성 작업 일지
1. "작업" 탭 클릭
2. 마이크 버튼 클릭 (권한 허용)
3. 녹음 시작
4. 녹음 중지
5. AI 텍스트 변환 결과 확인

### 5. 주요 기능 탐색

- **📅 일정 관리**: 홈 대시보드에서 전체 일정 확인
- **🤖 AI 예측**: 제품 상태 사전 진단
- **💡 AI 추천**: 부품 및 서비스 추천
- **📋 상담 스크립트**: AI 생성 상담 가이드
- **🎤 음성 녹음**: 핸즈프리 작업 일지
- **📚 서비스 이력**: 과거 서비스 기록

### 6. 모바일 테스트

#### Chrome DevTools
1. F12 키 또는 우클릭 → 검사
2. 상단 모바일 아이콘 클릭 (Ctrl+Shift+M)
3. 기기 선택 (iPhone, Galaxy 등)
4. 반응형 디자인 확인

#### 실제 기기
1. 같은 Wi-Fi 네트워크 연결
2. PC IP 확인: `ipconfig` (Windows) 또는 `ifconfig` (Mac/Linux)
3. 모바일 브라우저에서 `http://<PC_IP>:3000` 접속

### 7. 트러블슈팅

#### 포트 충돌
```bash
# 다른 포트로 실행
PORT=3001 npm run dev
```

#### 캐시 문제
```bash
# node_modules 삭제 후 재설치
rm -rf node_modules package-lock.json
npm install
```

#### 빌드 오류
```bash
# Next.js 캐시 삭제
rm -rf .next
npm run build
```

### 8. 데모 데이터

앱은 다음과 같은 Mock 데이터를 사용합니다:

- **고객**: 5명 (김민준, 이서윤, 박지호, 정수민, 최현우)
- **제품**: 6개 (공기청정기 2, 정수기 2, 비데 1, 매트리스 1)
- **방문 일정**: 5건
- **부품**: 8종류
- **서비스 이력**: 4건

### 9. 개발 가이드

#### 새로운 페이지 추가
```typescript
// app/new-page/page.tsx
export default function NewPage() {
  return <div>New Page</div>;
}
```

#### 새로운 컴포넌트 추가
```typescript
// components/NewComponent.tsx
'use client';

export default function NewComponent() {
  return <div>New Component</div>;
}
```

#### Mock 데이터 수정
```typescript
// lib/mockData.ts 파일 수정
```

### 10. 배포

#### Vercel (추천)
```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel
```

#### Docker
```bash
# Dockerfile 생성 후
docker build -t smart-cody-ai .
docker run -p 3000:3000 smart-cody-ai
```

### 11. 유용한 링크

- **Next.js 문서**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs

### 12. 도움말

문제가 발생하면 다음을 확인하세요:
1. Node.js 버전 (18+)
2. npm 의존성 설치 완료
3. 포트 3000 사용 가능
4. 브라우저 캐시 삭제

---

**Ready to go!** 🚀
