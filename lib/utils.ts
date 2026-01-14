import { ProductType, ProductStatus, ServiceType } from './types';

// Format date to Korean format
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}년 ${month}월 ${day}일`;
}

// Format date to short format
export function formatShortDate(dateString: string): string {
  const date = new Date(dateString);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${month}/${day}`;
}

// Format time to Korean format
export function formatTime(timeString: string): string {
  const [hours, minutes] = timeString.split(':');
  return `${hours}:${minutes}`;
}

// Format phone number
export function formatPhoneNumber(phone: string): string {
  return phone.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
}

// Get product type display name
export function getProductTypeName(type: ProductType): string {
  const names: Record<ProductType, string> = {
    air_purifier: '공기청정기',
    water_purifier: '정수기',
    bidet: '비데',
    mattress: '매트리스',
  };
  return names[type] || type;
}

// Get product status display name and color
export function getProductStatusInfo(status: ProductStatus): { name: string; color: string; badge: string } {
  const statusInfo: Record<ProductStatus, { name: string; color: string; badge: string }> = {
    excellent: { name: '최상', color: 'text-green-600', badge: 'badge-success' },
    good: { name: '양호', color: 'text-blue-600', badge: 'badge-info' },
    fair: { name: '보통', color: 'text-yellow-600', badge: 'badge-warning' },
    needs_attention: { name: '주의 필요', color: 'text-orange-600', badge: 'badge-warning' },
    critical: { name: '긴급', color: 'text-red-600', badge: 'badge-danger' },
  };
  return statusInfo[status] || statusInfo.fair;
}

// Get service type display name
export function getServiceTypeName(type: ServiceType): string {
  const names: Record<ServiceType, string> = {
    regular_maintenance: '정기 점검',
    repair: '수리',
    installation: '설치',
    consultation: '상담',
  };
  return names[type] || type;
}

// Get priority display info
export function getPriorityInfo(priority: 'low' | 'medium' | 'high'): { name: string; color: string; badge: string } {
  const priorityInfo = {
    low: { name: '낮음', color: 'text-gray-600', badge: 'bg-gray-100 text-gray-800' },
    medium: { name: '보통', color: 'text-blue-600', badge: 'bg-blue-100 text-blue-800' },
    high: { name: '높음', color: 'text-red-600', badge: 'bg-red-100 text-red-800' },
  };
  return priorityInfo[priority];
}

// Calculate days since date
export function daysSince(dateString: string): number {
  const date = new Date(dateString);
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

// Format duration in minutes to readable format
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${minutes}분`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours}시간 ${mins}분` : `${hours}시간`;
}

// Format currency (Korean Won)
export function formatCurrency(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`;
}

// Get membership level display info
export function getMembershipInfo(level: 'basic' | 'premium' | 'vip'): { name: string; color: string; badge: string } {
  const membershipInfo = {
    basic: { name: '베이직', color: 'text-gray-600', badge: 'bg-gray-100 text-gray-800' },
    premium: { name: '프리미엄', color: 'text-blue-600', badge: 'bg-blue-100 text-blue-800' },
    vip: { name: 'VIP', color: 'text-purple-600', badge: 'bg-purple-100 text-purple-800' },
  };
  return membershipInfo[level];
}

// Calculate confidence percentage
export function formatConfidence(confidence: number): string {
  return `${Math.round(confidence * 100)}%`;
}

// Get today's date in YYYY-MM-DD format
export function getTodayDate(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Check if date is today
export function isToday(dateString: string): boolean {
  return dateString === getTodayDate();
}

// Check if date is tomorrow
export function isTomorrow(dateString: string): boolean {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const day = String(tomorrow.getDate()).padStart(2, '0');
  return dateString === `${year}-${month}-${day}`;
}

// Get relative date string
export function getRelativeDateString(dateString: string): string {
  if (isToday(dateString)) {
    return '오늘';
  }
  if (isTomorrow(dateString)) {
    return '내일';
  }
  return formatDate(dateString);
}
