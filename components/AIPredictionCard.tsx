'use client';

import { AIPrediction } from '@/lib/types';
import { getProductTypeName, formatConfidence, formatDuration } from '@/lib/utils';

interface AIPredictionCardProps {
  prediction: AIPrediction;
}

export default function AIPredictionCard({ prediction }: AIPredictionCardProps) {
  const urgencyColors = {
    low: 'text-green-600 bg-green-50',
    medium: 'text-yellow-600 bg-yellow-50',
    high: 'text-red-600 bg-red-50',
  };

  return (
    <div className="card border-l-4 border-coway-blue">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-lg text-gray-900">🤖 AI 예측 분석</h3>
        <span className="text-sm text-gray-600">신뢰도: {formatConfidence(prediction.confidence)}</span>
      </div>

      <div className="mb-3">
        <p className="text-sm font-medium text-gray-700 mb-1">{getProductTypeName(prediction.productType)}</p>
        <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${urgencyColors[prediction.predictions.urgencyLevel]}`}>
          긴급도: {prediction.predictions.urgencyLevel === 'high' ? '높음' : prediction.predictions.urgencyLevel === 'medium' ? '보통' : '낮음'}
        </div>
      </div>

      {prediction.predictions.issuesFound.length > 0 && (
        <div className="mb-3">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">🔍 발견된 이슈:</h4>
          <ul className="space-y-1">
            {prediction.predictions.issuesFound.map((issue, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-start">
                <span className="text-red-500 mr-2">•</span>
                <span>{issue}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mb-3">
        <h4 className="text-sm font-semibold text-gray-700 mb-2">✅ 권장 조치:</h4>
        <ul className="space-y-1">
          {prediction.predictions.recommendedActions.map((action, index) => (
            <li key={index} className="text-sm text-gray-600 flex items-start">
              <span className="text-coway-blue mr-2">•</span>
              <span>{action}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-gray-50 p-3 rounded-lg">
        <p className="text-sm text-gray-700">
          <span className="font-semibold">예상 작업 시간:</span>{' '}
          {formatDuration(prediction.predictions.estimatedTimeRequired)}
        </p>
      </div>
    </div>
  );
}
