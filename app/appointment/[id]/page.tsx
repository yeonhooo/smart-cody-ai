'use client';

import { useRouter, useParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import { mockAppointments, mockServiceHistory } from '@/lib/mockData';
import { generateAIPrediction, generateAIRecommendation } from '@/lib/aiService';
import { Appointment, AIPrediction, AIRecommendation } from '@/lib/types';
import {
  formatDate,
  formatTime,
  formatPhoneNumber,
  getMembershipInfo,
  getServiceTypeName,
  formatDuration,
} from '@/lib/utils';
import ProductCard from '@/components/ProductCard';
import AIPredictionCard from '@/components/AIPredictionCard';
import RecommendationCard from '@/components/RecommendationCard';
import ConsultationScript from '@/components/ConsultationScript';
import ServiceHistoryList from '@/components/ServiceHistoryList';
import VoiceRecorder from '@/components/VoiceRecorder';

export default function AppointmentDetailPage() {
  const router = useRouter();
  const params = useParams();
  const appointmentId = params.id as string;

  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [predictions, setPredictions] = useState<AIPrediction[]>([]);
  const [recommendation, setRecommendation] = useState<AIRecommendation | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'ai' | 'history' | 'work'>('overview');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Find the appointment
    const apt = mockAppointments.find(a => a.id === appointmentId);
    if (apt) {
      setAppointment(apt);
      
      // Generate AI predictions for all products
      const productPredictions = apt.customer.products.map(product => 
        generateAIPrediction(product)
      );
      setPredictions(productPredictions);
      
      // Generate AI recommendation
      const rec = generateAIRecommendation(apt.customer);
      setRecommendation(rec);
    }
    
    setIsLoading(false);
  }, [appointmentId]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-coway-blue mx-auto mb-4"></div>
          <p className="text-gray-600">로딩 중...</p>
        </div>
      </div>
    );
  }

  if (!appointment) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">방문 일정을 찾을 수 없습니다.</p>
          <button onClick={() => router.push('/')} className="btn-primary">
            홈으로 돌아가기
          </button>
        </div>
      </div>
    );
  }

  const customerHistory = mockServiceHistory.filter(
    h => h.customerId === appointment.customer.id
  );
  const membershipInfo = getMembershipInfo(appointment.customer.membershipLevel);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-coway-blue text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={() => router.push('/')}
            className="flex items-center text-white mb-3 hover:text-gray-200"
          >
            <span className="mr-2">←</span> 뒤로
          </button>
          
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold mb-1">{appointment.customer.name}</h1>
              <p className="text-sm opacity-90">{formatPhoneNumber(appointment.customer.phone)}</p>
            </div>
            <span className={`badge ${membershipInfo.badge}`}>{membershipInfo.name}</span>
          </div>
        </div>
      </div>

      {/* Appointment Info */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-gray-600 mb-1">방문 일시</p>
              <p className="font-semibold text-gray-900">
                {formatDate(appointment.date)} {formatTime(appointment.time)}
              </p>
            </div>
            <div>
              <p className="text-gray-600 mb-1">서비스 유형</p>
              <p className="font-semibold text-gray-900">{getServiceTypeName(appointment.type)}</p>
            </div>
            <div className="col-span-2">
              <p className="text-gray-600 mb-1">주소</p>
              <p className="font-medium text-gray-900">{appointment.customer.address}</p>
            </div>
            <div>
              <p className="text-gray-600 mb-1">예상 소요 시간</p>
              <p className="font-semibold text-gray-900">{formatDuration(appointment.estimatedDuration)}</p>
            </div>
            <div>
              <p className="text-gray-600 mb-1">제품 수</p>
              <p className="font-semibold text-gray-900">{appointment.customer.products.length}개</p>
            </div>
          </div>
          
          {appointment.notes && (
            <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">📝 메모:</span> {appointment.notes}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-1">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'overview'
                  ? 'border-coway-blue text-coway-blue'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              📋 개요
            </button>
            <button
              onClick={() => setActiveTab('ai')}
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'ai'
                  ? 'border-coway-blue text-coway-blue'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              🤖 AI 분석
            </button>
            <button
              onClick={() => setActiveTab('history')}
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'history'
                  ? 'border-coway-blue text-coway-blue'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              📚 이력
            </button>
            <button
              onClick={() => setActiveTab('work')}
              className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === 'work'
                  ? 'border-coway-blue text-coway-blue'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              🎤 작업
            </button>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">제품 정보</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {appointment.customer.products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>

            {appointment.customer.notes && (
              <div className="card bg-blue-50 border-blue-200">
                <h3 className="font-semibold text-gray-900 mb-2">👤 고객 특이사항</h3>
                <p className="text-sm text-gray-700">{appointment.customer.notes}</p>
              </div>
            )}

            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-3">빠른 연락</h3>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${appointment.customer.phone}`}
                  className="btn-primary text-center"
                >
                  📞 전화걸기
                </a>
                <a
                  href={`sms:${appointment.customer.phone}`}
                  className="btn-secondary text-center"
                >
                  💬 문자보내기
                </a>
              </div>
            </div>
          </div>
        )}

        {/* AI Analysis Tab */}
        {activeTab === 'ai' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">🤖 제품별 AI 예측</h2>
              <div className="space-y-4">
                {predictions.map(prediction => (
                  <AIPredictionCard key={prediction.productId} prediction={prediction} />
                ))}
              </div>
            </div>

            {recommendation && (
              <>
                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-3">💡 AI 추천</h2>
                  <RecommendationCard recommendation={recommendation} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-3">📋 상담 스크립트</h2>
                  <ConsultationScript recommendation={recommendation} />
                </div>
              </>
            )}
          </div>
        )}

        {/* History Tab */}
        {activeTab === 'history' && (
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-3">📚 서비스 이력</h2>
            <ServiceHistoryList history={customerHistory} />
          </div>
        )}

        {/* Work Log Tab */}
        {activeTab === 'work' && (
          <div className="space-y-4">
            <VoiceRecorder
              onTranscriptionComplete={(text) => {
                console.log('작업 일지:', text);
              }}
            />

            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-3">✅ 작업 완료 처리</h3>
              <p className="text-sm text-gray-600 mb-4">
                작업이 완료되면 아래 버튼을 눌러 완료 처리하세요.
              </p>
              <button
                onClick={() => {
                  alert('작업이 완료되었습니다! 고객 만족도 조사가 전송됩니다.');
                  router.push('/');
                }}
                className="btn-primary w-full"
              >
                작업 완료
              </button>
            </div>

            <div className="card bg-green-50 border-green-200">
              <h3 className="font-semibold text-gray-900 mb-2">💡 작업 팁</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>음성 녹음으로 작업 내용을 실시간으로 기록하세요</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>AI 예측을 참고하여 효율적으로 작업하세요</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>상담 스크립트로 전문적인 고객 응대를 하세요</span>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
