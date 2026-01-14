'use client';

import { useState, useEffect } from 'react';
import { mockVoiceToText } from '@/lib/aiService';

interface VoiceRecorderProps {
  onTranscriptionComplete?: (text: string) => void;
}

export default function VoiceRecorder({ onTranscriptionComplete }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcription, setTranscription] = useState('');
  const [mediaRecorder, setMediaRecorder] = useState<MediaRecorder | null>(null);
  const [audioChunks, setAudioChunks] = useState<Blob[]>([]);

  useEffect(() => {
    // Check if browser supports MediaRecorder
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      console.warn('음성 녹음이 이 브라우저에서 지원되지 않습니다.');
    }
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' });
        setIsProcessing(true);
        
        // Use mock transcription for demo
        const text = await mockVoiceToText(audioBlob);
        setTranscription(text);
        setIsProcessing(false);
        
        if (onTranscriptionComplete) {
          onTranscriptionComplete(text);
        }

        // Stop all audio tracks
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      setMediaRecorder(recorder);
      setIsRecording(true);
      setAudioChunks([]);
      setTranscription('');
    } catch (error) {
      console.error('음성 녹음 시작 실패:', error);
      alert('마이크 접근 권한이 필요합니다.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      mediaRecorder.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="card">
      <h3 className="font-bold text-lg text-gray-900 mb-4">🎤 음성 작업 일지</h3>
      
      <div className="flex flex-col items-center">
        <button
          onClick={isRecording ? stopRecording : startRecording}
          disabled={isProcessing}
          className={`w-24 h-24 rounded-full flex items-center justify-center text-white font-bold text-lg transition-all ${
            isRecording
              ? 'bg-red-500 hover:bg-red-600 animate-pulse'
              : isProcessing
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-coway-blue hover:bg-coway-lightblue'
          }`}
        >
          {isProcessing ? (
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
          ) : isRecording ? (
            <span className="text-4xl">⏹</span>
          ) : (
            <span className="text-4xl">🎤</span>
          )}
        </button>

        <p className="mt-4 text-sm text-gray-600 text-center">
          {isProcessing
            ? 'AI가 음성을 텍스트로 변환 중...'
            : isRecording
            ? '녹음 중... 버튼을 다시 눌러 종료'
            : '버튼을 눌러 음성 녹음 시작'}
        </p>
      </div>

      {transcription && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-700 mb-2">📝 변환된 텍스트:</h4>
          <p className="text-sm text-gray-800 whitespace-pre-wrap">{transcription}</p>
          
          <div className="mt-3 flex space-x-2">
            <button
              onClick={() => {
                navigator.clipboard.writeText(transcription);
                alert('클립보드에 복사되었습니다!');
              }}
              className="btn-secondary text-sm"
            >
              📋 복사
            </button>
            <button
              onClick={() => setTranscription('')}
              className="btn-secondary text-sm"
            >
              🗑️ 지우기
            </button>
          </div>
        </div>
      )}

      <div className="mt-4 p-3 bg-blue-50 rounded-lg">
        <p className="text-xs text-gray-600">
          💡 <strong>Tip:</strong> 작업 내용을 음성으로 기록하면 AI가 자동으로 텍스트로 변환합니다. 
          양손을 자유롭게 사용하면서 작업 일지를 작성하세요.
        </p>
      </div>
    </div>
  );
}
