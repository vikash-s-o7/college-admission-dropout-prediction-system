import axios from 'axios';

const API_BASE_URL = window.location.port === '5173'
  ? 'http://localhost:8080/api'
  : '/api';

// Create Axios Instance
const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor to inject JWT Bearer Token
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('dropout_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const api = {
  // Authentication
  login: async (email, password, role) => {
    const res = await client.post('/auth/login', { email, password, role });
    if (res.data.token) {
      localStorage.setItem('dropout_token', res.data.token);
      localStorage.setItem('dropout_role', res.data.role);
      localStorage.setItem('dropout_name', res.data.name);
      localStorage.setItem('dropout_email', res.data.email);
    }
    return res.data;
  },

  register: async (name, email, password) => {
    const res = await client.post('/auth/register', { name, email, password });
    return res.data;
  },

  logout: () => {
    localStorage.removeItem('dropout_token');
    localStorage.removeItem('dropout_role');
    localStorage.removeItem('dropout_name');
    localStorage.removeItem('dropout_email');
  },

  getCurrentUser: () => {
    return {
      token: localStorage.getItem('dropout_token'),
      role: localStorage.getItem('dropout_role'),
      name: localStorage.getItem('dropout_name'),
      email: localStorage.getItem('dropout_email'),
    };
  },

  // Student profile operations
  getProfile: async () => {
    const res = await client.get('/student/profile');
    return res.data;
  },

  updateProfile: async (profileData) => {
    const res = await client.post('/student/profile', profileData);
    return res.data;
  },

  getPrediction: async () => {
    const res = await client.get('/student/predict');
    return res.data;
  },

  getEligibleScholarships: async () => {
    const res = await client.get('/student/scholarships');
    return res.data;
  },

  getRecommendedColleges: async () => {
    const res = await client.get('/student/colleges');
    return res.data;
  },

  getStudentAppointments: async () => {
    const res = await client.get('/student/appointments');
    return res.data;
  },

  bookAppointment: async (date, time, reason) => {
    const res = await client.post('/student/appointments', { date, time, reason });
    return res.data;
  },

  getNotifications: async () => {
    const res = await client.get('/student/notifications');
    return res.data;
  },

  markNotificationRead: async (id) => {
    const res = await client.post(`/student/notifications/${id}/read`);
    return res.data;
  },

  uploadDocument: async (file, fileType) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', fileType);
    const res = await client.post('/student/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return res.data;
  },

  getUploadedDocuments: async () => {
    const res = await client.get('/student/documents');
    return res.data;
  },

  // Counselor operations
  getCounselorStudents: async () => {
    const res = await client.get('/counselor/students');
    return res.data;
  },

  getCounselorAppointments: async () => {
    const res = await client.get('/counselor/appointments');
    return res.data;
  },

  updateAppointmentDetails: async (id, status, notes, recommendations, videoLink) => {
    const res = await client.post(`/counselor/appointments/${id}`, {
      status,
      notes,
      recommendations,
      videoLink
    });
    return res.data;
  },

  // Admin operations
  getAdminAnalytics: async () => {
    const res = await client.get('/admin/analytics');
    return res.data;
  },

  getAdminColleges: async () => {
    const res = await client.get('/admin/colleges');
    return res.data;
  },

  addAdminCollege: async (collegeData) => {
    const res = await client.post('/admin/colleges', collegeData);
    return res.data;
  },

  deleteAdminCollege: async (id) => {
    const res = await client.delete(`/admin/colleges/${id}`);
    return res.data;
  },

  getAdminCourses: async () => {
    const res = await client.get('/admin/courses');
    return res.data;
  },

  addAdminCourse: async (courseData) => {
    const res = await client.post('/admin/courses', courseData);
    return res.data;
  },

  deleteAdminCourse: async (id) => {
    const res = await client.delete(`/admin/courses/${id}`);
    return res.data;
  },

  getAdminScholarships: async () => {
    const res = await client.get('/admin/scholarships');
    return res.data;
  },

  addAdminScholarship: async (scholarshipData) => {
    const res = await client.post('/admin/scholarships', scholarshipData);
    return res.data;
  },

  deleteAdminScholarship: async (id) => {
    const res = await client.delete(`/admin/scholarships/${id}`);
    return res.data;
  },

  getModelMetrics: async () => {
    const res = await client.get('/admin/model');
    return res.data;
  },

  trainModel: async (algorithm) => {
    const res = await client.post('/admin/model/train', { algorithm });
    return res.data;
  },

  // Chatbot Assistant
  sendChatMessage: async (message) => {
    const res = await client.post('/chatbot', { message });
    return res.data;
  }
};
