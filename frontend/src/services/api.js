import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Items API
export const itemsAPI = {
  getAll: () => api.get('/api/items'),
  getById: (id) => api.get(`/api/items/${id}`),
  create: (data) => api.post('/api/items', data),
  update: (id, data) => api.put(`/api/items/${id}`, data),
  delete: (id) => api.delete(`/api/items/${id}`),
};

// Chat API
export const chatAPI = {
  sendMessage: (message, conversationId = null) => 
    api.post('/api/chat', { message, conversation_id: conversationId }),
  
  getConversations: () => api.get('/api/chat/conversations'),
  
  getConversation: (conversationId) => 
    api.get(`/api/chat/conversations/${conversationId}`),
  
  getMessages: (conversationId) => 
    api.get(`/api/chat/conversations/${conversationId}/messages`),
  
  createConversation: (title) => 
    api.post('/api/chat/conversations', { title }),
  
  deleteConversation: (conversationId) => 
    api.delete(`/api/chat/conversations/${conversationId}`),
};

// Health check
export const healthCheck = () => api.get('/api/health');

export default api;
