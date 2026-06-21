import api from '../api/axiosConfig';

export const adminService = {
  getUsers: () => api.get('/admin/users'),
  getAllScans: () => api.get('/admin/scans'),
  getBlacklist: () => api.get('/admin/blacklist'),
  addBlacklist: (domain) => api.post('/admin/blacklist', { domain }),
  deleteBlacklist: (id) => api.delete(`/admin/blacklist/${id}`),
  getKeywords: () => api.get('/admin/keywords'),
  addKeyword: (keyword) => api.post('/admin/keywords', { keyword }),
  deleteKeyword: (id) => api.delete(`/admin/keywords/${id}`),
  getAuditLogs: () => api.get('/admin/audit-logs'),
};

export default adminService;
