'use client';

import { Appointment } from '@/lib/types';
import {
  formatTime,
  getServiceTypeName,
  getPriorityInfo,
  formatDuration,
  getRelativeDateString,
} from '@/lib/utils';

interface AppointmentCardProps {
  appointment: Appointment;
  onClick?: () => void;
}

export default function AppointmentCard({ appointment, onClick }: AppointmentCardProps) {
  const priorityInfo = getPriorityInfo(appointment.priority);
  const statusColors = {
    scheduled: 'bg-blue-50 border-blue-200',
    in_progress: 'bg-green-50 border-green-200',
    completed: 'bg-gray-50 border-gray-200',
    cancelled: 'bg-red-50 border-red-200',
  };

  return (
    <div
      className={`border-2 rounded-lg p-4 mb-3 cursor-pointer transition-all hover:shadow-md ${
        statusColors[appointment.status]
      }`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="font-bold text-lg text-gray-900">{appointment.customer.name}</h3>
          <p className="text-sm text-gray-600">{appointment.customer.address}</p>
        </div>
        <span className={`badge ${priorityInfo.badge} ml-2`}>{priorityInfo.name}</span>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-3 text-sm">
        <div className="flex items-center">
          <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span className="text-gray-700">{getRelativeDateString(appointment.date)}</span>
        </div>
        <div className="flex items-center">
          <svg className="w-4 h-4 mr-2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="text-gray-700">{formatTime(appointment.time)}</span>
        </div>
      </div>

      <div className="mt-3 flex justify-between items-center">
        <span className="text-sm font-medium text-coway-blue">{getServiceTypeName(appointment.type)}</span>
        <span className="text-xs text-gray-500">{formatDuration(appointment.estimatedDuration)}</span>
      </div>

      {appointment.notes && (
        <div className="mt-2 text-xs text-gray-600 bg-white p-2 rounded">
          📝 {appointment.notes}
        </div>
      )}
    </div>
  );
}
