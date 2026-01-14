from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.routers import items, chat
from app.services.aws_mock import mock_aws_service


@asynccontextmanager
async def lifespan(app: FastAPI):
    """애플리케이션 시작 및 종료 시 실행되는 함수"""
    # 시작 시 Mock AWS 서비스 시작
    print("🚀 Mock AWS 서비스 시작 중...")
    mock_aws_service.start()
    print("✅ Mock AWS 서비스 시작 완료")
    
    yield
    
    # 종료 시 Mock AWS 서비스 정리
    print("🛑 Mock AWS 서비스 중지 중...")
    mock_aws_service.stop()
    print("✅ Mock AWS 서비스 중지 완료")


# FastAPI 애플리케이션 생성
app = FastAPI(
    title="Smart Cody AI API",
    description="AI 어시스턴트 백엔드 API with Mock AWS Services",
    version="1.0.0",
    lifespan=lifespan
)

# CORS 미들웨어 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 라우터 등록
app.include_router(items.router)
app.include_router(chat.router)


@app.get("/")
async def root():
    """루트 엔드포인트"""
    return {
        "message": "Smart Cody AI API에 오신 것을 환영합니다!",
        "docs": "/docs",
        "redoc": "/redoc"
    }


@app.get("/api/health")
async def health_check():
    """헬스 체크 엔드포인트"""
    return {
        "status": "healthy",
        "service": "Smart Cody AI API",
        "mock_services": ["DynamoDB", "S3"]
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
