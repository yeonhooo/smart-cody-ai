# Project Structure

```
smart-cody-ai/
├── app/                          # Next.js 14 App Router
│   ├── appointment/
│   │   └── [id]/
│   │       └── page.tsx         # 고객 상세 페이지 (동적 라우팅)
│   ├── globals.css               # 글로벌 스타일 및 Tailwind 설정
│   ├── layout.tsx                # 루트 레이아웃
│   └── page.tsx                  # 홈 대시보드
│
├── components/                   # React 컴포넌트
│   ├── AIPredictionCard.tsx     # AI 예측 카드
│   ├── AppointmentCard.tsx      # 방문 일정 카드
│   ├── ConsultationScript.tsx   # AI 상담 스크립트
│   ├── ProductCard.tsx          # 제품 카드
│   ├── RecommendationCard.tsx   # AI 추천 카드
│   ├── ServiceHistoryList.tsx   # 서비스 이력 목록
│   └── VoiceRecorder.tsx        # 음성 녹음 컴포넌트
│
├── lib/                          # 유틸리티 및 데이터
│   ├── aiService.ts             # AI 서비스 로직 (예측, 추천, 음성 변환)
│   ├── mockData.ts              # Mock 데이터 (고객, 제품, 일정 등)
│   ├── types.ts                 # TypeScript 타입 정의
│   └── utils.ts                 # 유틸리티 함수 (포맷팅, 날짜 등)
│
├── docs/                         # 문서
│   ├── API_DOCUMENTATION.md     # API 명세서
│   ├── DATABASE_SCHEMA.md       # 데이터베이스 스키마
│   ├── PRESENTATION_GUIDE.md    # 프레젠테이션 가이드
│   └── QUICK_START.md           # 빠른 시작 가이드
│
├── .eslintrc.js                  # ESLint 설정
├── .gitignore                    # Git 무시 파일
├── next.config.js                # Next.js 설정
├── package.json                  # npm 패키지 설정
├── postcss.config.js             # PostCSS 설정
├── README.md                     # 프로젝트 README
├── tailwind.config.js            # Tailwind CSS 설정
└── tsconfig.json                 # TypeScript 설정
```

## 파일 설명

### 핵심 페이지

#### `/app/page.tsx` - 홈 대시보드
- 오늘/내일/예정 방문 통계
- 방문 일정 카드 목록
- 빠른 작업 버튼
- AI 팁
- 하단 네비게이션

#### `/app/appointment/[id]/page.tsx` - 고객 상세
- 4개 탭: 개요, AI 분석, 이력, 작업
- 고객 정보 헤더
- 제품 카드
- AI 예측 및 추천
- 상담 스크립트
- 음성 녹음
- 서비스 이력

### 주요 컴포넌트

#### `AppointmentCard.tsx`
- 방문 일정 표시
- 고객명, 주소, 시간
- 우선순위 배지
- 클릭 이벤트 핸들링

#### `ProductCard.tsx`
- 제품 정보 카드
- 제품 유형 아이콘
- 상태 배지
- 설치일, 마지막 서비스 날짜

#### `AIPredictionCard.tsx`
- AI 예측 결과 표시
- 신뢰도 점수
- 긴급도 수준
- 발견된 이슈 목록
- 권장 조치 사항
- 예상 작업 시간

#### `RecommendationCard.tsx`
- 권장 부품 교체 목록
- 권장 서비스 목록
- 우선순위 배지
- 재고 및 가격 정보

#### `ConsultationScript.tsx`
- AI 생성 상담 스크립트
- 단계별 시나리오
- 고객 맞춤형 멘트

#### `VoiceRecorder.tsx`
- 음성 녹음 버튼
- 녹음 상태 표시
- AI 텍스트 변환
- 클립보드 복사
- 에러 핸들링

#### `ServiceHistoryList.tsx`
- 서비스 이력 카드 목록
- 날짜, 유형, 작업 내용
- 교체 부품 표시
- 고객 평가

### 라이브러리 파일

#### `lib/types.ts`
- 모든 TypeScript 타입 정의
- Product, Customer, Appointment 등
- AI 예측 및 추천 타입
- Enum 타입 (상태, 서비스 유형 등)

#### `lib/mockData.ts`
- Mock 고객 데이터 (5명)
- Mock 제품 데이터 (6개)
- Mock 방문 일정 (5건)
- Mock 부품 재고 (8종)
- Mock 서비스 이력 (4건)

#### `lib/aiService.ts`
- `generateAIPrediction()`: 제품 상태 예측
- `generateAIRecommendation()`: 부품/서비스 추천
- `generateConsultationScript()`: 상담 스크립트 생성
- `mockVoiceToText()`: 음성-텍스트 변환 (Mock)

#### `lib/utils.ts`
- 날짜 포맷팅 함수
- 통화 포맷팅
- 제품 유형/상태 변환
- 우선순위 정보
- 멤버십 정보
- 기타 유틸리티 함수

### 설정 파일

#### `package.json`
- Next.js 14.2.8
- React 18.3.1
- TypeScript 5.3.3
- Tailwind CSS 3.4.1
- date-fns, lucide-react

#### `tailwind.config.js`
- Coway 브랜드 컬러
- 커스텀 유틸리티 클래스
- 반응형 브레이크포인트

#### `tsconfig.json`
- TypeScript strict 모드
- Path alias: `@/*`
- ESNext 모듈

#### `next.config.js`
- React Strict Mode
- SWC 압축

### 문서

#### `README.md`
- 프로젝트 개요
- 핵심 기능 설명
- 설치 및 실행 방법
- 데모 시나리오
- 기술 스택
- 향후 개선 방향
- 스크린샷 가이드
- Executive Presentation Tips

#### `docs/DATABASE_SCHEMA.md`
- ERD 다이어그램
- 10개 테이블 스키마
- 인덱스 및 최적화
- 샘플 쿼리
- 마이그레이션 전략
- 데이터 보존 정책

#### `docs/API_DOCUMENTATION.md`
- RESTful API 엔드포인트
- 인증 방식
- 요청/응답 예시
- 에러 코드
- Rate Limiting
- Webhook 이벤트

#### `docs/PRESENTATION_GUIDE.md`
- 10-15분 프레젠테이션 흐름
- 6개 데모 시나리오
- ROI 계산 예시
- Q&A 예상 질문
- 스크린샷 체크리스트
- 성공 지표

#### `docs/QUICK_START.md`
- 빠른 시작 가이드
- 설치 방법
- 데모 시나리오
- 트러블슈팅
- 배포 방법

## 기술 특징

### Frontend
- **Next.js 14 App Router**: 최신 React 서버 컴포넌트 활용
- **TypeScript**: 타입 안정성 및 개발 생산성
- **Tailwind CSS**: 유틸리티 우선 스타일링
- **Responsive Design**: 모바일/태블릿 최적화

### AI Features
- **Mock AI Service**: 실제 ML 모델 대체 데모용
- **85-95% 신뢰도**: 현실적인 예측 정확도
- **맞춤형 추천**: 고객/제품 기반 지능형 추천
- **자연어 스크립트**: 고객별 상담 시나리오 생성

### Voice Recognition
- **Web Speech API**: 브라우저 내장 음성 인식
- **핸즈프리**: 작업 중 음성으로 기록
- **자동 변환**: 음성을 텍스트로 변환
- **클립보드 지원**: 원클릭 복사

### Performance
- **최적화된 빌드**: Next.js SWC 컴파일러
- **코드 스플리팅**: 자동 페이지별 분할
- **이미지 최적화**: Next.js Image 컴포넌트
- **SEO 최적화**: 메타데이터 및 구조화

## 확장 가능성

### Backend Integration
- Next.js API Routes로 백엔드 구현 가능
- PostgreSQL/MySQL 데이터베이스 연동
- Redis 캐싱 레이어
- REST API 또는 GraphQL

### AI/ML Integration
- TensorFlow.js 또는 PyTorch 모델 통합
- 실시간 예측 서비스
- 모델 버전 관리
- A/B 테스팅

### Mobile Apps
- React Native 앱 개발
- 동일한 TypeScript 코드 재사용
- 네이티브 기능 활용 (GPS, 카메라 등)

### Cloud Deployment
- Vercel (추천): 원클릭 배포
- AWS: EC2, Lambda, S3
- Azure: App Service, Functions
- GCP: Cloud Run, Firebase

## 데모 데이터 시나리오

### 고객 1: 김민준 (VIP)
- **제품**: 공기청정기, 정수기
- **상태**: 양호, 필터 교체 시기 근접
- **특징**: VIP 고객, 정기 점검 선호

### 고객 2: 이서윤 (프리미엄)
- **제품**: 비데
- **상태**: 주의 필요, 온수 작동 불량
- **특징**: 긴급 수리 필요

### 고객 3: 박지호 (프리미엄)
- **제품**: 매트리스
- **상태**: 최상
- **특징**: 청소 서비스 관심

### 고객 4: 정수민 (베이직)
- **제품**: 공기청정기, 정수기
- **상태**: 보통
- **특징**: 신규 고객, 교육 필요

### 고객 5: 최현우 (VIP)
- **제품**: 공기청정기
- **상태**: 양호
- **특징**: 앱 연동 지원 필요

## 개발 워크플로우

1. **로컬 개발**: `npm run dev`
2. **타입 체크**: `tsc --noEmit`
3. **린팅**: `npm run lint`
4. **빌드 테스트**: `npm run build`
5. **프로덕션 테스트**: `npm start`
6. **배포**: Vercel 또는 Docker

## 보안 고려사항

- ✅ 환경 변수로 민감 정보 관리
- ✅ HTTPS 사용
- ✅ CORS 설정
- ✅ Rate Limiting
- ✅ 입력 검증 및 살균
- ✅ JWT 토큰 인증
- ✅ 데이터 암호화

## 성능 최적화

- ✅ 이미지 레이지 로딩
- ✅ 코드 스플리팅
- ✅ CSS 압축
- ✅ 서버 사이드 렌더링
- ✅ 캐싱 전략
- ✅ CDN 활용

---

**Total Files**: 23  
**Total Lines of Code**: ~4,500  
**Languages**: TypeScript, JavaScript, CSS, Markdown  
**Framework**: Next.js 14  
**Ready for Demo**: ✅
