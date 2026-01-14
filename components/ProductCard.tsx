'use client';

import { Product } from '@/lib/types';
import { getProductTypeName, getProductStatusInfo, formatDate, daysSince } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const statusInfo = getProductStatusInfo(product.status);
  const daysSinceService = daysSince(product.lastServiceDate);

  return (
    <div className="card">
      <div className="flex justify-between items-start mb-3">
        <div className="flex-1">
          <div className="flex items-center mb-1">
            <span className="text-2xl mr-2">
              {product.type === 'air_purifier' && '💨'}
              {product.type === 'water_purifier' && '💧'}
              {product.type === 'bidet' && '🚿'}
              {product.type === 'mattress' && '🛏️'}
            </span>
            <h3 className="font-bold text-lg text-gray-900">{getProductTypeName(product.type)}</h3>
          </div>
          <p className="text-sm font-medium text-gray-700">{product.model}</p>
          <p className="text-xs text-gray-500 mt-1">S/N: {product.serialNumber}</p>
        </div>
        <span className={`badge ${statusInfo.badge}`}>{statusInfo.name}</span>
      </div>

      <div className="border-t pt-3 space-y-2 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">설치일:</span>
          <span className="text-gray-900">{formatDate(product.installDate)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">마지막 서비스:</span>
          <span className="text-gray-900">
            {formatDate(product.lastServiceDate)}
            <span className="text-xs text-gray-500 ml-2">({daysSinceService}일 전)</span>
          </span>
        </div>
      </div>
    </div>
  );
}
