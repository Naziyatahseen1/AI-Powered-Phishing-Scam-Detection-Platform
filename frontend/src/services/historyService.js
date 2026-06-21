import api from '../api/axiosConfig';

export const historyService = {
  getHistory: () => api.get('/history'),
  getHistoryDetails: (id) => api.get(`/history/${id}`),
  deleteHistory: (id) => api.delete(`/history/${id}`),
};

export default historyService;
