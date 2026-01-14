'use client';

import { ServiceHistory } from '@/lib/types';
import { formatDate, getServiceTypeName, formatDuration } from '@/lib/utils';

interface ServiceHistoryListProps {
  history: ServiceHistory[];
}

export default function ServiceHistoryList({ history }: ServiceHistoryListProps) {
  if (history.length === 0) {
    return (
      <div className="card text-center py-8">
        <p className="text-gray-500">서비스 이력이 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {history.map((service) => (
        <div key={service.id} className="card">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-semibold text-gray-900">{getServiceTypeName(service.type)}</h4>
              <p className="text-sm text-gray-600">{formatDate(service.date)}</p>
            </div>
            {service.rating && (
              <div className="flex items-center">
                <span className="text-yellow-500 mr-1">⭐</span>
                <span className="font-semibold text-gray-900">{service.rating}.0</span>
              </div>
            )}
          </div>

          <p className="text-sm text-gray-700 mb-2">{service.description}</p>

          {service.partsReplaced.length > 0 && (
            <div className="mb-2">
              <p className="text-xs text-gray-600 mb-1">교체 부품:</p>
              <div className="flex flex-wrap gap-1">
                {service.partsReplaced.map((part, index) => (
                  <span key={index} className="badge badge-info text-xs">
                    {part}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-between items-center text-xs text-gray-500 mt-2 pt-2 border-t">
            <span>👨‍🔧 {service.technician}</span>
            <span>⏱️ {formatDuration(service.duration)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
