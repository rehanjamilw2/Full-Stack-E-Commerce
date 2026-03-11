import api from './api';

// Contact Services
export const contactService = {
  submitMessage: async (messageData) => {
    const response = await api.post('/contact', messageData);
    return response.data;
  },

  // Admin only
  getAllMessages: async (params = {}) => {
    const response = await api.get('/contact', { params });
    return response.data;
  },

  getMessageById: async (id) => {
    const response = await api.get(`/contact/${id}`);
    return response.data;
  },

  replyToMessage: async (id, replyData) => {
    const response = await api.put(`/contact/${id}/reply`, replyData);
    return response.data;
  },

  updateMessageStatus: async (id, status) => {
    const response = await api.put(`/contact/${id}/status`, { status });
    return response.data;
  },

  deleteMessage: async (id) => {
    const response = await api.delete(`/contact/${id}`);
    return response.data;
  },

  getContactStats: async () => {
    const response = await api.get('/contact/stats/overview');
    return response.data;
  },
};
