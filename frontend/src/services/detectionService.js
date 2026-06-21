import api from '../api/axiosConfig';

export const detectionService = {
  scanUrl: (url) => api.post('/detect/url', { url }),
  scanMessage: (message) => api.post('/detect/message', { message }),
  scanEmail: (subject, content) => api.post('/detect/email', { subject, content }),
};

export default detectionService;
