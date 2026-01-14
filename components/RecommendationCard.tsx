'use client';

import { AIRecommendation } from '@/lib/types';
import { mockParts } from '@/lib/mockData';
import { formatCurrency } from '@/lib/utils';

interface RecommendationCardProps {
  recommendation: AIRecommendation;
}

export default function RecommendationCard({ recommendation }: RecommendationCardProps) {
  const priorityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-blue-100 text-blue-800',
    high: 'bg-red-100 text-red-800',
  };

  return (
    <div className="card border-l-4 border-green-500">
      <h3 className="font-bold text-lg text-gray-900 mb-4">💡 AI 추천 사항</h3>

      {recommendation.recommendedParts.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">🔧 권장 부품 교체:</h4>
          <div className="space-y-2">
            {recommendation.recommendedParts.map((rec, index) => {
              const part = mockParts.find(p => p.id === rec.partId);
              return (
                <div key={index} className="bg-gray-50 p-3 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-medium text-gray-900">{rec.partName}</span>
                    <span className={`badge ${priorityColors[rec.priority]}`}>
                      {rec.priority === 'high' ? '높음' : rec.priority === 'medium' ? '보통' : '낮음'}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{rec.reason}</p>
                  {part && (
                    <div className="text-xs text-gray-500 flex justify-between">
                      <span>재고: {part.stock}개</span>
                      <span className="font-semibold text-coway-blue">{formatCurrency(part.price)}</span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {recommendation.recommendedServices.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-3">🛠️ 권장 서비스:</h4>
          <div className="space-y-2">
            {recommendation.recommendedServices.map((service, index) => (
              <div key={index} className="bg-gray-50 p-3 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium text-gray-900">{service.service}</span>
                  <span className="font-semibold text-coway-blue text-sm">{formatCurrency(service.estimatedCost)}</span>
                </div>
                <p className="text-sm text-gray-600">{service.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {recommendation.recommendedParts.length === 0 && recommendation.recommendedServices.length === 0 && (
        <div className="text-center py-4">
          <p className="text-gray-600">✨ 현재 모든 제품이 양호한 상태입니다</p>
          <p className="text-sm text-gray-500 mt-2">추가 조치가 필요하지 않습니다.</p>
        </div>
      )}
    </div>
  );
}
