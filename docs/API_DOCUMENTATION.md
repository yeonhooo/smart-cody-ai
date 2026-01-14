# API Documentation

## Overview

This document outlines the RESTful API endpoints for the Smart Cody AI Assistant application. These endpoints are designed to support the frontend application and can be implemented using Next.js API routes or a separate backend service.

**Base URL**: `/api/v1`

---

## Authentication

All API requests require authentication using JWT tokens.

### Headers
```
Authorization: Bearer <token>
Content-Type: application/json
```

---

## Endpoints

### 1. Authentication

#### POST /auth/login
사용자 로그인

**Request:**
```json
{
  "employee_number": "EMP-001",
  "password": "secure_password"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "tech-001",
      "name": "홍길동",
      "region": "강남",
      "role": "technician"
    }
  }
}
```

#### POST /auth/logout
로그아웃

**Response:**
```json
{
  "success": true,
  "message": "Successfully logged out"
}
```

---

### 2. Appointments

#### GET /appointments
현재 사용자의 일정 목록 조회

**Query Parameters:**
- `date`: 날짜 필터 (YYYY-MM-DD)
- `status`: 상태 필터 (scheduled, in_progress, completed, cancelled)
- `page`: 페이지 번호 (default: 1)
- `limit`: 페이지당 항목 수 (default: 20)

**Response:**
```json
{
  "success": true,
  "data": {
    "appointments": [
      {
        "id": "apt-001",
        "customer": {
          "id": "cust-001",
          "name": "김민준",
          "phone": "010-1234-5678",
          "address": "서울시 강남구...",
          "membership_level": "vip"
        },
        "date": "2024-01-15",
        "time": "10:00",
        "status": "scheduled",
        "type": "regular_maintenance",
        "estimated_duration": 60,
        "priority": "medium",
        "notes": "공기청정기 필터 교체 예정"
      }
    ],
    "pagination": {
      "current_page": 1,
      "total_pages": 5,
      "total_items": 95,
      "items_per_page": 20
    }
  }
}
```

#### GET /appointments/:id
특정 일정 상세 조회

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "apt-001",
    "customer": {
      "id": "cust-001",
      "name": "김민준",
      "phone": "010-1234-5678",
      "address": "서울시 강남구...",
      "membership_level": "vip",
      "notes": "정기 점검 선호, 오전 방문 요청",
      "products": [
        {
          "id": "prod-001",
          "type": "air_purifier",
          "model": "AIRMEGA 400S",
          "serial_number": "AP-2023-001234",
          "status": "good",
          "install_date": "2023-03-15",
          "last_service_date": "2024-09-10"
        }
      ]
    },
    "date": "2024-01-15",
    "time": "10:00",
    "status": "scheduled",
    "type": "regular_maintenance",
    "estimated_duration": 60,
    "priority": "medium",
    "notes": "공기청정기 필터 교체 예정"
  }
}
```

#### PUT /appointments/:id/status
일정 상태 업데이트

**Request:**
```json
{
  "status": "in_progress",
  "actual_start_time": "2024-01-15T10:05:00Z"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Appointment status updated",
  "data": {
    "id": "apt-001",
    "status": "in_progress"
  }
}
```

---

### 3. Customers

#### GET /customers/:id
고객 정보 조회

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "cust-001",
    "name": "김민준",
    "phone": "010-1234-5678",
    "email": "kim@example.com",
    "address": "서울시 강남구...",
    "membership_level": "vip",
    "registration_date": "2023-01-10",
    "notes": "정기 점검 선호, 오전 방문 요청",
    "products": [...],
    "total_services": 12,
    "average_rating": 4.8
  }
}
```

#### GET /customers/:id/history
고객 서비스 이력

**Query Parameters:**
- `page`: 페이지 번호
- `limit`: 페이지당 항목 수

**Response:**
```json
{
  "success": true,
  "data": {
    "history": [
      {
        "id": "svc-001",
        "date": "2024-09-10",
        "type": "regular_maintenance",
        "product": {
          "id": "prod-001",
          "type": "air_purifier",
          "model": "AIRMEGA 400S"
        },
        "technician": "코디-홍길동",
        "description": "정기 점검 및 필터 교체",
        "parts_replaced": ["HEPA 필터", "탈취 필터"],
        "duration": 45,
        "rating": 5,
        "total_cost": 134000
      }
    ],
    "pagination": {...}
  }
}
```

---

### 4. AI Predictions

#### POST /ai/predict
제품 상태 예측

**Request:**
```json
{
  "product_id": "prod-001"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "prediction_id": "pred-001",
    "product_id": "prod-001",
    "product_type": "air_purifier",
    "predicted_status": "fair",
    "confidence": 0.87,
    "predictions": {
      "issues_found": [
        "필터 수명 80% 초과",
        "센서 민감도 저하"
      ],
      "recommended_actions": [
        "즉시 필터 교체 필요",
        "센서 점검 및 청소",
        "팬 모터 진동 체크"
      ],
      "estimated_time_required": 60,
      "urgency_level": "medium"
    },
    "generated_at": "2024-01-14T10:30:00Z"
  }
}
```

#### GET /ai/predictions/:product_id
제품의 과거 예측 조회

**Response:**
```json
{
  "success": true,
  "data": {
    "predictions": [
      {
        "id": "pred-001",
        "prediction_date": "2024-01-14T10:30:00Z",
        "predicted_status": "fair",
        "confidence": 0.87,
        "urgency_level": "medium",
        "actual_status": "fair",
        "accuracy": 0.95
      }
    ]
  }
}
```

---

### 5. AI Recommendations

#### POST /ai/recommend
고객별 부품 및 서비스 추천

**Request:**
```json
{
  "customer_id": "cust-001"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "recommendation_id": "rec-001",
    "customer_id": "cust-001",
    "recommended_parts": [
      {
        "part_id": "part-001",
        "part_name": "HEPA 필터",
        "reason": "필터 교체 주기 도래 (마지막 교체 후 6개월 경과)",
        "priority": "high",
        "stock": 45,
        "price": 89000
      }
    ],
    "recommended_services": [
      {
        "service": "매트리스 전문 청소",
        "reason": "정기 청소 주기 (4개월) 도래",
        "estimated_cost": 80000
      }
    ],
    "generated_at": "2024-01-14T10:30:00Z"
  }
}
```

---

### 6. Consultation Script

#### POST /ai/consultation-script
AI 상담 스크립트 생성

**Request:**
```json
{
  "customer_id": "cust-001",
  "appointment_id": "apt-001"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "customer_id": "cust-001",
    "script": [
      "안녕하세요 김민준 고객님, 항상 코웨이를 이용해 주셔서 감사합니다. VIP 고객님을 위한 특별 서비스를 제공하겠습니다.",
      "AI 분석 결과, 공기청정기 필터 교체가 필요한 시점입니다.",
      "지난 2024년 9월 10일 방문 시 정기 점검을 진행했었습니다. 그 이후 제품 사용에 불편함은 없으셨나요?",
      "오늘 HEPA 필터와 탈취 필터 교체를 권장드립니다. 제품 성능 유지를 위해 필요한 조치입니다.",
      "서비스 완료 후 만족도 조사를 부탁드립니다. 항상 최상의 서비스를 제공하도록 노력하겠습니다."
    ],
    "generated_at": "2024-01-14T10:30:00Z"
  }
}
```

---

### 7. Parts

#### GET /parts
부품 목록 조회

**Query Parameters:**
- `product_type`: 제품 유형 필터
- `low_stock`: 재고 부족 필터 (true/false)
- `search`: 검색어
- `page`: 페이지 번호
- `limit`: 페이지당 항목 수

**Response:**
```json
{
  "success": true,
  "data": {
    "parts": [
      {
        "id": "part-001",
        "name": "HEPA 필터",
        "description": "Ultra HEPA 필터, 99.97% 미세먼지 제거",
        "price": 89000,
        "stock": 45,
        "minimum_stock": 10,
        "lifespan_months": 12,
        "product_types": ["air_purifier"]
      }
    ],
    "pagination": {...}
  }
}
```

#### GET /parts/:id
부품 상세 정보

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "part-001",
    "name": "HEPA 필터",
    "description": "Ultra HEPA 필터, 99.97% 미세먼지 제거",
    "price": 89000,
    "stock": 45,
    "minimum_stock": 10,
    "lifespan_months": 12,
    "product_types": ["air_purifier"],
    "supplier": "필터코리아",
    "usage_count_30days": 23
  }
}
```

---

### 8. Service History

#### POST /service-history
서비스 이력 생성

**Request:**
```json
{
  "customer_id": "cust-001",
  "product_id": "prod-001",
  "appointment_id": "apt-001",
  "service_type": "regular_maintenance",
  "description": "정기 점검 및 필터 교체",
  "parts_used": [
    {
      "part_id": "part-001",
      "quantity": 1
    },
    {
      "part_id": "part-002",
      "quantity": 1
    }
  ],
  "duration_minutes": 45
}
```

**Response:**
```json
{
  "success": true,
  "message": "Service history created",
  "data": {
    "id": "svc-123",
    "service_date": "2024-01-15",
    "total_cost": 134000
  }
}
```

#### PUT /service-history/:id/rating
고객 평가 등록

**Request:**
```json
{
  "rating": 5,
  "feedback": "매우 친절하고 전문적인 서비스였습니다."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Rating submitted"
}
```

---

### 9. Work Logs (Voice-to-Text)

#### POST /work-logs/transcribe
음성 파일을 텍스트로 변환

**Request:** (multipart/form-data)
```
audio: <audio file>
appointment_id: "apt-001"
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "log-001",
    "transcription": "공기청정기 HEPA 필터를 교체했습니다. 탈취 필터도 함께 교체했으며, 센서 청소를 완료했습니다...",
    "duration_seconds": 45,
    "audio_url": "https://storage.example.com/audio/log-001.webm",
    "created_at": "2024-01-15T11:30:00Z"
  }
}
```

#### GET /work-logs
작업 일지 목록

**Query Parameters:**
- `appointment_id`: 일정 ID 필터
- `date_from`: 시작 날짜
- `date_to`: 종료 날짜

**Response:**
```json
{
  "success": true,
  "data": {
    "logs": [
      {
        "id": "log-001",
        "appointment_id": "apt-001",
        "transcription": "...",
        "duration_seconds": 45,
        "created_at": "2024-01-15T11:30:00Z",
        "is_verified": true
      }
    ]
  }
}
```

---

### 10. Dashboard

#### GET /dashboard/stats
대시보드 통계

**Query Parameters:**
- `date`: 날짜 (default: today)

**Response:**
```json
{
  "success": true,
  "data": {
    "today_appointments": 2,
    "tomorrow_appointments": 3,
    "upcoming_appointments": 5,
    "high_priority_count": 1,
    "completed_today": 0,
    "average_rating": 4.8,
    "parts_low_stock": 3
  }
}
```

#### GET /dashboard/performance
코디 실적

**Query Parameters:**
- `period`: 기간 (week, month, year)

**Response:**
```json
{
  "success": true,
  "data": {
    "total_services": 45,
    "average_rating": 4.8,
    "total_revenue": 5400000,
    "customer_satisfaction": 0.96,
    "on_time_rate": 0.98,
    "parts_used_count": 78,
    "average_service_time": 52
  }
}
```

---

## Error Responses

### Standard Error Format
```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable error message",
    "details": {}
  }
}
```

### Error Codes

| Code | HTTP Status | Description |
|------|-------------|-------------|
| UNAUTHORIZED | 401 | 인증 실패 |
| FORBIDDEN | 403 | 권한 없음 |
| NOT_FOUND | 404 | 리소스를 찾을 수 없음 |
| VALIDATION_ERROR | 400 | 유효성 검사 실패 |
| INTERNAL_ERROR | 500 | 서버 내부 오류 |
| AI_SERVICE_ERROR | 503 | AI 서비스 오류 |
| RATE_LIMIT_EXCEEDED | 429 | 요청 제한 초과 |

---

## Rate Limiting

- **Standard Endpoints**: 100 requests per minute
- **AI Endpoints**: 20 requests per minute
- **File Upload**: 10 requests per minute

---

## Webhooks

### Events

#### appointment.status_changed
일정 상태 변경 시

**Payload:**
```json
{
  "event": "appointment.status_changed",
  "timestamp": "2024-01-15T10:05:00Z",
  "data": {
    "appointment_id": "apt-001",
    "old_status": "scheduled",
    "new_status": "in_progress",
    "technician_id": "tech-001"
  }
}
```

#### service.completed
서비스 완료 시

**Payload:**
```json
{
  "event": "service.completed",
  "timestamp": "2024-01-15T11:30:00Z",
  "data": {
    "service_history_id": "svc-123",
    "customer_id": "cust-001",
    "rating": 5
  }
}
```

---

## Next.js API Routes Implementation Example

### /app/api/appointments/route.ts
```typescript
import { NextRequest, NextResponse } from 'next/server';
import { mockAppointments } from '@/lib/mockData';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const date = searchParams.get('date');
  const status = searchParams.get('status');
  
  let appointments = mockAppointments;
  
  if (date) {
    appointments = appointments.filter(apt => apt.date === date);
  }
  
  if (status) {
    appointments = appointments.filter(apt => apt.status === status);
  }
  
  return NextResponse.json({
    success: true,
    data: {
      appointments,
      pagination: {
        current_page: 1,
        total_pages: 1,
        total_items: appointments.length,
        items_per_page: 20
      }
    }
  });
}
```

---

**Last Updated**: 2024-01-14
**Version**: 1.0
