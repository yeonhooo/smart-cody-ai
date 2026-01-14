import React, { useState, useEffect, useRef } from 'react';
import { chatAPI } from '../services/api';
import '../styles/ChatInterface.css';

const ChatInterface = () => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [conversationId, setConversationId] = useState(null);
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    try {
      const response = await chatAPI.getConversations();
      setConversations(response.data);
    } catch (err) {
      console.error('대화 목록 로드 실패:', err);
    }
  };

  const loadConversation = async (convId) => {
    try {
      setLoading(true);
      const response = await chatAPI.getMessages(convId);
      setMessages(response.data);
      setConversationId(convId);
      setError(null);
    } catch (err) {
      setError('대화를 불러오는데 실패했습니다.');
      console.error('대화 로드 실패:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    
    if (!inputMessage.trim()) return;

    const userMessage = inputMessage.trim();
    setInputMessage('');
    setLoading(true);
    setError(null);

    try {
      // 사용자 메시지를 즉시 UI에 표시
      const tempUserMsg = {
        id: Date.now(),
        content: userMessage,
        role: 'user',
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, tempUserMsg]);

      // API 호출
      const response = await chatAPI.sendMessage(userMessage, conversationId);
      
      // 대화 ID 업데이트 (새 대화인 경우)
      if (!conversationId) {
        setConversationId(response.data.conversation_id);
        await loadConversations();
      }

      // 실제 메시지로 대체하고 AI 응답 추가
      const messagesResponse = await chatAPI.getMessages(response.data.conversation_id);
      setMessages(messagesResponse.data);

    } catch (err) {
      setError('메시지 전송에 실패했습니다.');
      console.error('메시지 전송 실패:', err);
      // 실패한 경우 임시 메시지 제거
      setMessages(prev => prev.filter(msg => msg.id !== tempUserMsg.id));
    } finally {
      setLoading(false);
    }
  };

  const handleNewConversation = () => {
    setConversationId(null);
    setMessages([]);
    setError(null);
  };

  const handleDeleteConversation = async (convId) => {
    if (!window.confirm('이 대화를 삭제하시겠습니까?')) return;

    try {
      await chatAPI.deleteConversation(convId);
      await loadConversations();
      
      if (conversationId === convId) {
        handleNewConversation();
      }
    } catch (err) {
      alert('대화 삭제에 실패했습니다.');
      console.error('대화 삭제 실패:', err);
    }
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('ko-KR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="chat-interface">
      <div className="chat-sidebar">
        <div className="sidebar-header">
          <h2>대화 목록</h2>
          <button 
            className="new-chat-btn"
            onClick={handleNewConversation}
          >
            + 새 대화
          </button>
        </div>
        <div className="conversations-list">
          {conversations.map((conv) => (
            <div 
              key={conv.id} 
              className={`conversation-item ${conversationId === conv.id ? 'active' : ''}`}
            >
              <div onClick={() => loadConversation(conv.id)}>
                <div className="conversation-title">{conv.title}</div>
                <div className="conversation-meta">
                  {conv.message_count} 메시지
                </div>
              </div>
              <button 
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteConversation(conv.id);
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="chat-main">
        <div className="chat-header">
          <h1>🤖 Smart Cody AI 어시스턴트</h1>
          <p>무엇을 도와드릴까요?</p>
        </div>

        <div className="chat-messages">
          {messages.length === 0 && !loading && (
            <div className="welcome-message">
              <h2>안녕하세요! 👋</h2>
              <p>저는 Smart Cody AI 어시스턴트입니다.</p>
              <p>궁금한 것을 물어보세요!</p>
            </div>
          )}

          {messages.map((message) => (
            <div 
              key={message.id} 
              className={`message ${message.role}`}
            >
              <div className="message-avatar">
                {message.role === 'user' ? '👤' : '🤖'}
              </div>
              <div className="message-content">
                <div className="message-text">{message.content}</div>
                <div className="message-timestamp">
                  {formatTimestamp(message.timestamp)}
                </div>
              </div>
            </div>
          ))}

          {loading && (
            <div className="message assistant">
              <div className="message-avatar">🤖</div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}

          {error && (
            <div className="error-message">
              ⚠️ {error}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <form className="chat-input-form" onSubmit={handleSendMessage}>
          <input
            type="text"
            className="chat-input"
            placeholder="메시지를 입력하세요..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            disabled={loading}
          />
          <button 
            type="submit" 
            className="send-button"
            disabled={loading || !inputMessage.trim()}
          >
            {loading ? '⏳' : '📤'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatInterface;
