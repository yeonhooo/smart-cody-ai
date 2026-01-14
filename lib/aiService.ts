import { AIPrediction, AIRecommendation, Product, Customer, ProductType } from './types';
import { mockParts, mockServiceHistory } from './mockData';

// Mock AI Service for product status prediction
export function generateAIPrediction(product: Product): AIPrediction {
  const predictions: Record<string, any> = {
    'air_purifier': {
      excellent: {
        issuesFound: [],
        recommendedActions: ['다음 정기 점검까지 정상 작동 예상'],
        estimatedTimeRequired: 30,
        urgencyLevel: 'low' as const,
      },
      good: {
        issuesFound: ['필터 교체 시기 근접'],
        recommendedActions: ['1개월 이내 필터 교체 권장', '센서 청소 필요'],
        estimatedTimeRequired: 45,
        urgencyLevel: 'medium' as const,
      },
      fair: {
        issuesFound: ['필터 수명 80% 초과', '센서 민감도 저하'],
        recommendedActions: ['즉시 필터 교체 필요', '센서 점검 및 청소', '팬 모터 진동 체크'],
        estimatedTimeRequired: 60,
        urgencyLevel: 'medium' as const,
      },
      needs_attention: {
        issuesFound: ['필터 막힘 감지', '공기질 센서 오류 가능성'],
        recommendedActions: ['긴급 필터 교체', '전체 시스템 진단', '센서 교체 검토'],
        estimatedTimeRequired: 90,
        urgencyLevel: 'high' as const,
      },
    },
    'water_purifier': {
      excellent: {
        issuesFound: [],
        recommendedActions: ['수질 상태 양호', '다음 정기 점검 시까지 정상 사용 가능'],
        estimatedTimeRequired: 30,
        urgencyLevel: 'low' as const,
      },
      good: {
        issuesFound: ['필터 교체 시기 근접'],
        recommendedActions: ['2주 이내 필터 교체 권장', '수질 검사 실시'],
        estimatedTimeRequired: 60,
        urgencyLevel: 'medium' as const,
      },
      fair: {
        issuesFound: ['TDS 수치 상승', '필터 수명 85% 초과'],
        recommendedActions: ['즉시 필터 교체', '수질 정밀 검사', '배관 상태 점검'],
        estimatedTimeRequired: 75,
        urgencyLevel: 'medium' as const,
      },
      needs_attention: {
        issuesFound: ['수질 기준치 초과', '누수 가능성'],
        recommendedActions: ['즉시 사용 중단', '긴급 점검 필요', '전체 필터 교체', '배관 정밀 검사'],
        estimatedTimeRequired: 120,
        urgencyLevel: 'high' as const,
      },
    },
    'bidet': {
      excellent: {
        issuesFound: [],
        recommendedActions: ['정상 작동 중', '정기 점검 시 노즐 청소 예정'],
        estimatedTimeRequired: 25,
        urgencyLevel: 'low' as const,
      },
      good: {
        issuesFound: ['노즐 청소 필요'],
        recommendedActions: ['노즐 정기 청소', '온수 온도 센서 점검'],
        estimatedTimeRequired: 40,
        urgencyLevel: 'low' as const,
      },
      fair: {
        issuesFound: ['온수 온도 불안정', '노즐 석회질 축적'],
        recommendedActions: ['온도 센서 조정', '노즐 교체 검토', '필터 점검'],
        estimatedTimeRequired: 60,
        urgencyLevel: 'medium' as const,
      },
      needs_attention: {
        issuesFound: ['온수 작동 불량', '노즐 막힘'],
        recommendedActions: ['온도 센서 교체', '노즐 교체', '급수 라인 점검'],
        estimatedTimeRequired: 90,
        urgencyLevel: 'high' as const,
      },
    },
    'mattress': {
      excellent: {
        issuesFound: [],
        recommendedActions: ['매트리스 상태 우수', '정기 청소만 필요'],
        estimatedTimeRequired: 60,
        urgencyLevel: 'low' as const,
      },
      good: {
        issuesFound: ['경미한 오염 감지'],
        recommendedActions: ['정기 청소 권장', '커버 세척'],
        estimatedTimeRequired: 75,
        urgencyLevel: 'low' as const,
      },
      fair: {
        issuesFound: ['중등도 오염', '커버 마모'],
        recommendedActions: ['전문 청소 필요', '커버 교체 검토'],
        estimatedTimeRequired: 90,
        urgencyLevel: 'medium' as const,
      },
      needs_attention: {
        issuesFound: ['심각한 오염', '기능 저하'],
        recommendedActions: ['즉시 전문 청소', '커버 교체', '제품 교체 상담'],
        estimatedTimeRequired: 120,
        urgencyLevel: 'high' as const,
      },
    },
  };

  const statusKey = product.status === 'critical' ? 'needs_attention' : product.status;
  const predictionData = predictions[product.type][statusKey];

  return {
    productId: product.id,
    productType: product.type,
    status: product.status,
    confidence: 0.85 + Math.random() * 0.1, // 85-95% confidence
    predictions: predictionData,
  };
}

// Mock AI Service for parts and service recommendations
export function generateAIRecommendation(customer: Customer): AIRecommendation {
  const recommendedParts: AIRecommendation['recommendedParts'] = [];
  const recommendedServices: AIRecommendation['recommendedServices'] = [];

  // Analyze each product
  customer.products.forEach((product) => {
    const daysSinceLastService = Math.floor(
      (new Date().getTime() - new Date(product.lastServiceDate).getTime()) / (1000 * 60 * 60 * 24)
    );

    // Recommend parts based on product type and status
    if (product.type === 'air_purifier') {
      if (daysSinceLastService > 180 || product.status === 'fair' || product.status === 'needs_attention') {
        recommendedParts.push({
          partId: 'part-001',
          partName: 'HEPA 필터',
          reason: '필터 교체 주기 도래 (마지막 교체 후 6개월 경과)',
          priority: product.status === 'needs_attention' ? 'high' : 'medium',
        });
        recommendedParts.push({
          partId: 'part-002',
          partName: '탈취 필터',
          reason: '탈취 필터 동시 교체 권장',
          priority: 'medium',
        });
      }
    }

    if (product.type === 'water_purifier') {
      if (daysSinceLastService > 90 || product.status !== 'excellent') {
        recommendedParts.push({
          partId: 'part-003',
          partName: '프리 카본 필터',
          reason: '전처리 필터 교체 시기 (3개월 주기)',
          priority: 'high',
        });
      }
      if (daysSinceLastService > 365) {
        recommendedParts.push({
          partId: 'part-004',
          partName: '멤브레인 필터',
          reason: '멤브레인 필터 연간 교체',
          priority: 'high',
        });
      }
    }

    if (product.type === 'bidet') {
      if (product.status === 'needs_attention' || product.status === 'fair') {
        recommendedParts.push({
          partId: 'part-005',
          partName: '온도 센서',
          reason: 'AI 예측: 온도 센서 성능 저하 감지',
          priority: 'high',
        });
        recommendedParts.push({
          partId: 'part-006',
          partName: '노즐',
          reason: '노즐 교체로 위생 상태 개선',
          priority: 'medium',
        });
      }
    }

    if (product.type === 'mattress') {
      if (daysSinceLastService > 120) {
        recommendedServices.push({
          service: '매트리스 전문 청소',
          reason: '정기 청소 주기 (4개월) 도래',
          estimatedCost: 80000,
        });
      }
      if (daysSinceLastService > 720) {
        recommendedParts.push({
          partId: 'part-008',
          partName: '매트리스 커버',
          reason: '커버 수명 도래 (2년 경과)',
          priority: 'medium',
        });
      }
    }
  });

  // Generate consultation script
  const consultationScript = generateConsultationScript(customer, recommendedParts);

  return {
    customerId: customer.id,
    recommendedParts,
    recommendedServices,
    consultationScript,
  };
}

// Generate AI-powered consultation script
function generateConsultationScript(
  customer: Customer,
  recommendedParts: AIRecommendation['recommendedParts']
): string[] {
  const scripts: string[] = [];

  // Greeting based on membership level
  if (customer.membershipLevel === 'vip') {
    scripts.push(
      `안녕하세요 ${customer.name} 고객님, 항상 코웨이를 이용해 주셔서 감사합니다. VIP 고객님을 위한 특별 서비스를 제공하겠습니다.`
    );
  } else if (customer.membershipLevel === 'premium') {
    scripts.push(
      `안녕하세요 ${customer.name} 고객님, 프리미엄 고객님의 제품 상태를 꼼꼼히 점검하겠습니다.`
    );
  } else {
    scripts.push(`안녕하세요 ${customer.name} 고객님, 코웨이 스마트 코디입니다.`);
  }

  // Product status overview
  const criticalProducts = customer.products.filter(p => p.status === 'needs_attention' || p.status === 'critical');
  if (criticalProducts.length > 0) {
    scripts.push(
      `AI 분석 결과, ${criticalProducts.length}개 제품에서 주의가 필요한 상태가 감지되었습니다. 우선적으로 점검하겠습니다.`
    );
  } else {
    scripts.push('전반적으로 제품들이 양호한 상태로 유지되고 있습니다.');
  }

  // Service history reference
  const recentServices = mockServiceHistory.filter(s => s.customerId === customer.id);
  if (recentServices.length > 0) {
    const lastService = recentServices[recentServices.length - 1];
    scripts.push(
      `지난 ${lastService.date} 방문 시 ${lastService.type === 'regular_maintenance' ? '정기 점검' : '수리 서비스'}를 진행했었습니다. 그 이후 제품 사용에 불편함은 없으셨나요?`
    );
  }

  // Parts recommendation
  if (recommendedParts.length > 0) {
    scripts.push(
      `오늘 점검 결과를 바탕으로 ${recommendedParts.length}개의 부품 교체를 권장드립니다. 제품 성능 유지와 위생을 위해 필요한 조치입니다.`
    );
    
    const highPriorityParts = recommendedParts.filter(p => p.priority === 'high');
    if (highPriorityParts.length > 0) {
      scripts.push(
        `특히 ${highPriorityParts.map(p => p.partName).join(', ')}은(는) 우선적으로 교체가 필요합니다.`
      );
    }
  }

  // Product-specific advice
  customer.products.forEach((product) => {
    if (product.type === 'air_purifier') {
      scripts.push(
        '공기청정기는 계절 변화에 따라 필터 교체 주기가 달라질 수 있습니다. 황사가 심한 봄철에는 더 자주 점검해 드리겠습니다.'
      );
    }
    if (product.type === 'water_purifier') {
      scripts.push(
        '정수기 수질은 항상 최상의 상태로 유지되고 있습니다. 안심하고 사용하셔도 됩니다.'
      );
    }
  });

  // Closing based on customer notes
  if (customer.notes) {
    scripts.push(`참고 사항: ${customer.notes}`);
  }

  scripts.push(
    '서비스 완료 후 만족도 조사를 부탁드립니다. 항상 최상의 서비스를 제공하도록 노력하겠습니다.'
  );

  return scripts;
}

// Mock voice-to-text conversion
export function mockVoiceToText(audioBlob: Blob): Promise<string> {
  // In a real application, this would send the audio to a speech-to-text service
  // For demo purposes, return mock transcription
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockTranscriptions = [
        '공기청정기 HEPA 필터를 교체했습니다. 탈취 필터도 함께 교체했으며, 센서 청소를 완료했습니다. 고객님께서 제품 사용법에 대해 문의하셔서 상세히 설명드렸습니다. 작업 시간은 약 45분 소요되었습니다.',
        '정수기 정기 점검을 실시했습니다. 프리 카본 필터와 멤브레인 필터를 교체했습니다. 수질 검사 결과 모든 수치가 정상 범위입니다. 고객님께서 매우 만족하셨습니다.',
        '비데 온수 온도 센서를 교체했습니다. 노즐 청소도 함께 진행했습니다. 온수 온도가 정상적으로 작동하는 것을 확인했습니다. 고객님께 사용법을 안내드렸습니다.',
        '매트리스 전문 청소 서비스를 진행했습니다. UV 살균 처리를 완료했으며, 커버 상태도 양호합니다. 고객님께서 청소 결과에 대해 높은 만족도를 표현하셨습니다.',
        '신규 정수기 설치를 완료했습니다. 배관 연결 상태 양호하며, 수질 테스트 완료했습니다. 고객님께 정수기 사용법과 관리 방법을 상세히 교육했습니다. 앱 연동도 완료했습니다.',
      ];
      const randomTranscription = mockTranscriptions[Math.floor(Math.random() * mockTranscriptions.length)];
      resolve(randomTranscription);
    }, 1500);
  });
}
