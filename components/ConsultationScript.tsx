'use client';

import { AIRecommendation } from '@/lib/types';

interface ConsultationScriptProps {
  recommendation: AIRecommendation;
}

export default function ConsultationScript({ recommendation }: ConsultationScriptProps) {
  return (
    <div className="card border-l-4 border-purple-500">
      <h3 className="font-bold text-lg text-gray-900 mb-4">📋 AI 상담 스크립트</h3>
      
      <div className="space-y-3">
        {recommendation.consultationScript.map((script, index) => (
          <div key={index} className="flex items-start">
            <span className="flex-shrink-0 w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center font-bold text-sm mr-3">
              {index + 1}
            </span>
            <p className="flex-1 text-sm text-gray-700 leading-relaxed pt-1">{script}</p>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-purple-50 rounded-lg">
        <p className="text-xs text-gray-600">
          💡 <strong>AI 생성 스크립트:</strong> 고객의 제품 상태, 서비스 이력, 멤버십 등급을 분석하여 
          최적의 상담 시나리오를 제공합니다.
        </p>
      </div>
    </div>
  );
}
