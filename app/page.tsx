'use client';

import { useRouter } from 'next/navigation';
import { mockAppointments } from '@/lib/mockData';
import { getTodayDate, isTomorrow } from '@/lib/utils';
import AppointmentCard from '@/components/AppointmentCard';

export default function HomePage() {
  const router = useRouter();
  const todayDate = getTodayDate();
  
  const todayAppointments = mockAppointments.filter(apt => apt.date === todayDate);
  const tomorrowAppointments = mockAppointments.filter(apt => isTomorrow(apt.date));
  const upcomingAppointments = mockAppointments.filter(
    apt => apt.date !== todayDate && !isTomorrow(apt.date)
  );

  const handleAppointmentClick = (appointmentId: string) => {
    router.push(`/appointment/${appointmentId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-coway-blue to-coway-lightblue pb-20">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="text-3xl mr-3">🤖</div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Smart Cody AI</h1>
                <p className="text-sm text-gray-600">스마트 필드 서비스 어시스턴트</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">코디-홍길동</p>
              <p className="text-xs text-gray-600">강남지역 담당</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-600 mb-1">오늘 방문</p>
            <p className="text-3xl font-bold text-coway-blue">{todayAppointments.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-600 mb-1">내일 방문</p>
            <p className="text-3xl font-bold text-green-600">{tomorrowAppointments.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-600 mb-1">예정 방문</p>
            <p className="text-3xl font-bold text-purple-600">{upcomingAppointments.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-sm text-gray-600 mb-1">AI 분석</p>
            <p className="text-3xl font-bold text-orange-600">✓</p>
          </div>
        </div>

        {/* Today's Appointments */}
        {todayAppointments.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
              <span className="mr-2">📅</span> 오늘의 방문 일정
            </h2>
            <div className="space-y-3">
              {todayAppointments.map(appointment => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  onClick={() => handleAppointmentClick(appointment.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Tomorrow's Appointments */}
        {tomorrowAppointments.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
              <span className="mr-2">🔜</span> 내일의 방문 일정
            </h2>
            <div className="space-y-3">
              {tomorrowAppointments.map(appointment => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  onClick={() => handleAppointmentClick(appointment.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Appointments */}
        {upcomingAppointments.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white mb-3 flex items-center">
              <span className="mr-2">📆</span> 예정된 방문
            </h2>
            <div className="space-y-3">
              {upcomingAppointments.map(appointment => (
                <AppointmentCard
                  key={appointment.id}
                  appointment={appointment}
                  onClick={() => handleAppointmentClick(appointment.id)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <h3 className="font-bold text-gray-900 mb-3">⚡ 빠른 작업</h3>
          <div className="grid grid-cols-2 gap-3">
            <button className="btn-secondary py-3">
              🔍 고객 검색
            </button>
            <button className="btn-secondary py-3">
              📊 실적 확인
            </button>
            <button className="btn-secondary py-3">
              📦 재고 확인
            </button>
            <button className="btn-secondary py-3">
              📞 고객 연락
            </button>
          </div>
        </div>

        {/* AI Tips */}
        <div className="bg-white rounded-lg shadow p-4">
          <h3 className="font-bold text-gray-900 mb-3">💡 AI 팁</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <p className="flex items-start">
              <span className="text-coway-blue mr-2">•</span>
              <span>각 고객의 제품 상태를 클릭하면 AI 예측 분석을 확인할 수 있습니다.</span>
            </p>
            <p className="flex items-start">
              <span className="text-coway-blue mr-2">•</span>
              <span>음성 녹음 기능으로 작업 내용을 손쉽게 기록하세요.</span>
            </p>
            <p className="flex items-start">
              <span className="text-coway-blue mr-2">•</span>
              <span>AI 상담 스크립트를 활용하여 전문적인 고객 응대를 하세요.</span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-4 gap-1 py-2">
            <button className="flex flex-col items-center py-2 text-coway-blue">
              <span className="text-2xl mb-1">🏠</span>
              <span className="text-xs font-medium">홈</span>
            </button>
            <button className="flex flex-col items-center py-2 text-gray-600 hover:text-coway-blue">
              <span className="text-2xl mb-1">📅</span>
              <span className="text-xs">일정</span>
            </button>
            <button className="flex flex-col items-center py-2 text-gray-600 hover:text-coway-blue">
              <span className="text-2xl mb-1">🤖</span>
              <span className="text-xs">AI 분석</span>
            </button>
            <button className="flex flex-col items-center py-2 text-gray-600 hover:text-coway-blue">
              <span className="text-2xl mb-1">👤</span>
              <span className="text-xs">내 정보</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
