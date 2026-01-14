# Database Schema Design

## Overview

This document outlines the database schema for the Smart Cody AI Assistant application. The schema is designed to support field service management, customer relationship management, product tracking, and AI-powered predictions.

## Entity Relationship Diagram (ERD)

```
┌─────────────┐       ┌──────────────┐       ┌─────────────┐
│  Customers  │───────│   Products   │───────│   Parts     │
│             │   1:N │              │   N:M │             │
└─────────────┘       └──────────────┘       └─────────────┘
       │                      │                      │
       │ 1:N                  │ 1:N                  │ 1:N
       │                      │                      │
┌─────────────┐       ┌──────────────┐       ┌─────────────┐
│Appointments │       │ServiceHistory│       │ PartUsage   │
│             │       │              │       │             │
└─────────────┘       └──────────────┘       └─────────────┘
       │                      │
       │ 1:N                  │ 1:1
       │                      │
┌─────────────┐       ┌──────────────┐
│AIPredictions│       │ Technicians  │
│             │       │              │
└─────────────┘       └──────────────┘
```

## Tables

### 1. customers
고객 정보를 저장하는 메인 테이블

```sql
CREATE TABLE customers (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    address TEXT NOT NULL,
    email VARCHAR(100),
    membership_level ENUM('basic', 'premium', 'vip') DEFAULT 'basic',
    registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_phone (phone),
    INDEX idx_membership (membership_level),
    INDEX idx_name (name)
);
```

**Fields:**
- `id`: 고유 고객 ID (예: cust-001)
- `name`: 고객 이름
- `phone`: 전화번호
- `address`: 주소
- `email`: 이메일 (선택)
- `membership_level`: 멤버십 등급 (basic/premium/vip)
- `registration_date`: 가입일
- `notes`: 고객 특이사항
- `is_active`: 활성 상태
- `created_at`: 생성 일시
- `updated_at`: 수정 일시

---

### 2. products
고객이 보유한 코웨이 제품 정보

```sql
CREATE TABLE products (
    id VARCHAR(50) PRIMARY KEY,
    customer_id VARCHAR(50) NOT NULL,
    type ENUM('air_purifier', 'water_purifier', 'bidet', 'mattress') NOT NULL,
    model VARCHAR(100) NOT NULL,
    serial_number VARCHAR(100) UNIQUE NOT NULL,
    install_date DATE NOT NULL,
    last_service_date DATE,
    status ENUM('excellent', 'good', 'fair', 'needs_attention', 'critical') DEFAULT 'good',
    warranty_expiry_date DATE,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    INDEX idx_customer (customer_id),
    INDEX idx_type (type),
    INDEX idx_status (status),
    INDEX idx_serial (serial_number)
);
```

**Fields:**
- `id`: 제품 ID
- `customer_id`: 고객 ID (외래키)
- `type`: 제품 유형
- `model`: 모델명
- `serial_number`: 시리얼 번호 (고유)
- `install_date`: 설치일
- `last_service_date`: 마지막 서비스 날짜
- `status`: 제품 상태
- `warranty_expiry_date`: 보증 만료일
- `is_active`: 활성 상태 (해지 여부)

---

### 3. parts
부품 재고 및 정보

```sql
CREATE TABLE parts (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    lifespan_months INT NOT NULL,
    minimum_stock INT DEFAULT 10,
    product_types JSON, -- ['air_purifier', 'water_purifier']
    supplier VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_name (name),
    INDEX idx_stock (stock)
);
```

**Fields:**
- `id`: 부품 ID
- `name`: 부품명
- `description`: 설명
- `price`: 가격
- `stock`: 재고 수량
- `lifespan_months`: 수명 (개월)
- `minimum_stock`: 최소 재고
- `product_types`: 적용 가능한 제품 유형 (JSON)
- `supplier`: 공급업체

---

### 4. technicians
필드 서비스 기술자 (코디) 정보

```sql
CREATE TABLE technicians (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(20) NOT NULL,
    email VARCHAR(100),
    region VARCHAR(100) NOT NULL,
    specialization JSON, -- ['air_purifier', 'water_purifier']
    employee_number VARCHAR(50) UNIQUE NOT NULL,
    hire_date DATE NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    INDEX idx_region (region),
    INDEX idx_employee_number (employee_number)
);
```

**Fields:**
- `id`: 코디 ID
- `name`: 이름
- `phone`: 전화번호
- `email`: 이메일
- `region`: 담당 지역
- `specialization`: 전문 분야 (JSON)
- `employee_number`: 사원번호
- `hire_date`: 입사일

---

### 5. appointments
고객 방문 일정

```sql
CREATE TABLE appointments (
    id VARCHAR(50) PRIMARY KEY,
    customer_id VARCHAR(50) NOT NULL,
    technician_id VARCHAR(50) NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    status ENUM('scheduled', 'in_progress', 'completed', 'cancelled') DEFAULT 'scheduled',
    type ENUM('regular_maintenance', 'repair', 'installation', 'consultation') NOT NULL,
    estimated_duration INT NOT NULL, -- minutes
    priority ENUM('low', 'medium', 'high') DEFAULT 'medium',
    notes TEXT,
    actual_start_time TIMESTAMP,
    actual_end_time TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    FOREIGN KEY (technician_id) REFERENCES technicians(id),
    INDEX idx_date (appointment_date),
    INDEX idx_status (status),
    INDEX idx_technician (technician_id),
    INDEX idx_customer (customer_id)
);
```

**Fields:**
- `id`: 일정 ID
- `customer_id`: 고객 ID (외래키)
- `technician_id`: 코디 ID (외래키)
- `appointment_date`: 방문 날짜
- `appointment_time`: 방문 시간
- `status`: 상태
- `type`: 서비스 유형
- `estimated_duration`: 예상 소요 시간
- `priority`: 우선순위
- `actual_start_time`: 실제 시작 시간
- `actual_end_time`: 실제 종료 시간

---

### 6. service_history
서비스 이력

```sql
CREATE TABLE service_history (
    id VARCHAR(50) PRIMARY KEY,
    customer_id VARCHAR(50) NOT NULL,
    product_id VARCHAR(50) NOT NULL,
    technician_id VARCHAR(50) NOT NULL,
    appointment_id VARCHAR(50),
    service_date DATE NOT NULL,
    service_type ENUM('regular_maintenance', 'repair', 'installation', 'consultation') NOT NULL,
    description TEXT NOT NULL,
    duration_minutes INT,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    customer_feedback TEXT,
    total_cost DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    FOREIGN KEY (technician_id) REFERENCES technicians(id),
    FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE SET NULL,
    INDEX idx_customer (customer_id),
    INDEX idx_product (product_id),
    INDEX idx_date (service_date),
    INDEX idx_technician (technician_id)
);
```

**Fields:**
- `id`: 서비스 이력 ID
- `customer_id`: 고객 ID (외래키)
- `product_id`: 제품 ID (외래키)
- `technician_id`: 코디 ID (외래키)
- `appointment_id`: 일정 ID (외래키, 선택)
- `service_date`: 서비스 날짜
- `service_type`: 서비스 유형
- `description`: 작업 설명
- `duration_minutes`: 실제 소요 시간
- `rating`: 고객 평가 (1-5)
- `customer_feedback`: 고객 피드백
- `total_cost`: 총 비용

---

### 7. part_usage
서비스 중 사용된 부품 기록

```sql
CREATE TABLE part_usage (
    id VARCHAR(50) PRIMARY KEY,
    service_history_id VARCHAR(50) NOT NULL,
    part_id VARCHAR(50) NOT NULL,
    quantity INT NOT NULL DEFAULT 1,
    price_at_time DECIMAL(10, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (service_history_id) REFERENCES service_history(id) ON DELETE CASCADE,
    FOREIGN KEY (part_id) REFERENCES parts(id),
    INDEX idx_service (service_history_id),
    INDEX idx_part (part_id)
);
```

**Fields:**
- `id`: 부품 사용 ID
- `service_history_id`: 서비스 이력 ID (외래키)
- `part_id`: 부품 ID (외래키)
- `quantity`: 사용 수량
- `price_at_time`: 당시 가격

---

### 8. ai_predictions
AI 예측 결과 저장

```sql
CREATE TABLE ai_predictions (
    id VARCHAR(50) PRIMARY KEY,
    product_id VARCHAR(50) NOT NULL,
    prediction_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    predicted_status ENUM('excellent', 'good', 'fair', 'needs_attention', 'critical') NOT NULL,
    confidence_score DECIMAL(3, 2) NOT NULL, -- 0.00 to 1.00
    issues_detected JSON, -- ['Filter replacement needed', 'Sensor degradation']
    recommended_actions JSON, -- ['Replace HEPA filter', 'Clean sensors']
    urgency_level ENUM('low', 'medium', 'high') NOT NULL,
    estimated_time_required INT, -- minutes
    model_version VARCHAR(50),
    actual_status ENUM('excellent', 'good', 'fair', 'needs_attention', 'critical'),
    prediction_accuracy DECIMAL(3, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    INDEX idx_product (product_id),
    INDEX idx_date (prediction_date),
    INDEX idx_urgency (urgency_level)
);
```

**Fields:**
- `id`: 예측 ID
- `product_id`: 제품 ID (외래키)
- `prediction_date`: 예측 생성 날짜
- `predicted_status`: 예측된 상태
- `confidence_score`: 신뢰도 점수 (0-1)
- `issues_detected`: 감지된 이슈 (JSON)
- `recommended_actions`: 권장 조치 (JSON)
- `urgency_level`: 긴급도
- `estimated_time_required`: 예상 소요 시간
- `model_version`: AI 모델 버전
- `actual_status`: 실제 상태 (검증용)
- `prediction_accuracy`: 예측 정확도

---

### 9. ai_recommendations
AI 추천 사항

```sql
CREATE TABLE ai_recommendations (
    id VARCHAR(50) PRIMARY KEY,
    customer_id VARCHAR(50) NOT NULL,
    recommendation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    recommended_parts JSON, -- [{'part_id': 'part-001', 'reason': '...', 'priority': 'high'}]
    recommended_services JSON, -- [{'service': 'Deep cleaning', 'reason': '...', 'cost': 80000}]
    consultation_script JSON, -- ['Step 1...', 'Step 2...']
    is_accepted BOOLEAN,
    feedback TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    INDEX idx_customer (customer_id),
    INDEX idx_date (recommendation_date)
);
```

**Fields:**
- `id`: 추천 ID
- `customer_id`: 고객 ID (외래키)
- `recommendation_date`: 추천 생성 날짜
- `recommended_parts`: 추천 부품 (JSON)
- `recommended_services`: 추천 서비스 (JSON)
- `consultation_script`: 상담 스크립트 (JSON)
- `is_accepted`: 수락 여부
- `feedback`: 피드백

---

### 10. work_logs
음성-텍스트 작업 일지

```sql
CREATE TABLE work_logs (
    id VARCHAR(50) PRIMARY KEY,
    service_history_id VARCHAR(50),
    technician_id VARCHAR(50) NOT NULL,
    appointment_id VARCHAR(50),
    log_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    transcription TEXT NOT NULL,
    audio_file_url VARCHAR(255),
    duration_seconds INT,
    is_verified BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    FOREIGN KEY (service_history_id) REFERENCES service_history(id) ON DELETE SET NULL,
    FOREIGN KEY (technician_id) REFERENCES technicians(id),
    FOREIGN KEY (appointment_id) REFERENCES appointments(id) ON DELETE SET NULL,
    INDEX idx_service (service_history_id),
    INDEX idx_technician (technician_id),
    INDEX idx_date (log_date)
);
```

**Fields:**
- `id`: 작업 일지 ID
- `service_history_id`: 서비스 이력 ID (외래키, 선택)
- `technician_id`: 코디 ID (외래키)
- `appointment_id`: 일정 ID (외래키, 선택)
- `log_date`: 일지 작성 날짜
- `transcription`: 변환된 텍스트
- `audio_file_url`: 오디오 파일 URL
- `duration_seconds`: 녹음 시간
- `is_verified`: 검증 여부

---

## Indexes and Performance Optimization

### Composite Indexes
```sql
-- Appointments by date and technician
CREATE INDEX idx_appointments_date_tech ON appointments(appointment_date, technician_id);

-- Service history by customer and date
CREATE INDEX idx_service_customer_date ON service_history(customer_id, service_date DESC);

-- Products by customer and status
CREATE INDEX idx_products_customer_status ON products(customer_id, status);

-- AI predictions by product and date
CREATE INDEX idx_predictions_product_date ON ai_predictions(product_id, prediction_date DESC);
```

### Full-Text Search Indexes
```sql
-- Customer search
CREATE FULLTEXT INDEX idx_customer_search ON customers(name, address, notes);

-- Product search
CREATE FULLTEXT INDEX idx_product_search ON products(model, serial_number);

-- Work logs search
CREATE FULLTEXT INDEX idx_worklogs_search ON work_logs(transcription);
```

---

## Sample Queries

### 1. Get customer with all products
```sql
SELECT 
    c.*, 
    p.id as product_id, 
    p.type, 
    p.model, 
    p.status,
    p.last_service_date
FROM customers c
LEFT JOIN products p ON c.id = p.customer_id
WHERE c.id = 'cust-001' AND p.is_active = TRUE;
```

### 2. Get today's appointments for a technician
```sql
SELECT 
    a.*,
    c.name as customer_name,
    c.phone,
    c.address,
    c.membership_level
FROM appointments a
JOIN customers c ON a.customer_id = c.id
WHERE a.technician_id = 'tech-001'
    AND a.appointment_date = CURDATE()
    AND a.status = 'scheduled'
ORDER BY a.appointment_time;
```

### 3. Get AI predictions for products needing attention
```sql
SELECT 
    p.model,
    p.serial_number,
    c.name as customer_name,
    pred.predicted_status,
    pred.confidence_score,
    pred.urgency_level,
    pred.issues_detected
FROM ai_predictions pred
JOIN products p ON pred.product_id = p.id
JOIN customers c ON p.customer_id = c.id
WHERE pred.urgency_level IN ('medium', 'high')
    AND pred.prediction_date >= DATE_SUB(NOW(), INTERVAL 7 DAY)
ORDER BY pred.urgency_level DESC, pred.confidence_score DESC;
```

### 4. Get service history with parts used
```sql
SELECT 
    sh.*,
    GROUP_CONCAT(CONCAT(pt.name, ' (', pu.quantity, ')') SEPARATOR ', ') as parts_used
FROM service_history sh
LEFT JOIN part_usage pu ON sh.id = pu.service_history_id
LEFT JOIN parts pt ON pu.part_id = pt.id
WHERE sh.customer_id = 'cust-001'
GROUP BY sh.id
ORDER BY sh.service_date DESC;
```

### 5. Get low stock parts
```sql
SELECT 
    id,
    name,
    stock,
    minimum_stock,
    (minimum_stock - stock) as shortage
FROM parts
WHERE stock < minimum_stock
ORDER BY shortage DESC;
```

---

## Migration Strategy

### Phase 1: Core Tables
1. customers
2. products
3. technicians
4. parts

### Phase 2: Operational Tables
1. appointments
2. service_history
3. part_usage

### Phase 3: AI & Analytics
1. ai_predictions
2. ai_recommendations
3. work_logs

---

## Data Retention Policy

- **Active Records**: Keep indefinitely
- **Completed Appointments**: 3 years
- **Service History**: 5 years (legal requirement)
- **AI Predictions**: 1 year
- **Work Logs**: 2 years
- **Deleted Customers**: Soft delete, archive after 1 year

---

## Backup Strategy

- **Full Backup**: Daily at 2:00 AM
- **Incremental Backup**: Every 6 hours
- **Transaction Log Backup**: Every hour
- **Retention**: 30 days

---

## Security Considerations

1. **Encryption at Rest**: Encrypt sensitive customer data
2. **Encryption in Transit**: Use TLS/SSL for all connections
3. **Access Control**: Role-based access (Admin, Technician, Manager)
4. **Audit Trail**: Log all data modifications
5. **GDPR Compliance**: Right to deletion, data portability

---

**Last Updated**: 2024-01-14
**Version**: 1.0
