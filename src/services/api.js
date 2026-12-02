import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 30000,
})

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sips_token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle 401 globally — redirect to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('sips_token')
      localStorage.removeItem('sips_user')
      if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(error)
  }
)

// ─── Auth API ──────────────────────────────────────────────────────────────
export const authAPI = {
  register: (name, email, password) =>
    api.post('/api/auth/register', { name, email, password }),
  login: (email, password) =>
    api.post('/api/auth/login', { email, password }),
  me: () => api.get('/api/auth/me'),
  forgotPassword: (email) =>
    api.post('/api/auth/forgot-password', { email }),
  resetPassword: (token, new_password) =>
    api.post('/api/auth/reset-password', { token, new_password }),
}

// ─── User API ──────────────────────────────────────────────────────────────
export const userAPI = {
  getProfile: () => api.get('/api/users/profile'),
  updateProfile: (data) => api.put('/api/users/profile', data),
}

// ─── Interview API ─────────────────────────────────────────────────────────
export const interviewAPI = {
  create: (config) => api.post('/api/interviews/create', config),
  list: () => api.get('/api/interviews/'),
  get: (id) => api.get(`/api/interviews/${id}`),
  submitAnswer: (id, question_id, answer) =>
    api.post(`/api/interviews/${id}/answer`, { question_id, answer }),
  skipQuestion: (id, question_id) =>
    api.post(`/api/interviews/${id}/skip`, { question_id }),
  complete: (id) => api.post(`/api/interviews/${id}/complete`),
  getResult: (id) => api.get(`/api/interviews/${id}/result`),
  delete: (id) => api.delete(`/api/interviews/${id}`),
}

// ─── Dashboard API ─────────────────────────────────────────────────────────
export const dashboardAPI = {
  stats: () => api.get('/api/dashboard/stats'),
  activity: () => api.get('/api/dashboard/activity'),
  weekly: () => api.get('/api/dashboard/weekly'),
}

// ─── Progress API ──────────────────────────────────────────────────────────
export const progressAPI = {
  get: () => api.get('/api/progress'),
  history: () => api.get('/api/progress/history'),
  skills: () => api.get('/api/progress/skills'),
}

// ─── Resume API ────────────────────────────────────────────────────────────
export const resumeAPI = {
  analyze: (file) => {
    const formData = new FormData()
    formData.append('file', file)
    return api.post('/api/resume/analyze', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 60000,
    })
  },
}

// ─── Job Description API ───────────────────────────────────────────────────
export const jdAPI = {
  analyze: (text, resume_id = null) =>
    api.post('/api/job-description/analyze', { text, resume_id }),
  generateInterview: (data) =>
    api.post('/api/job-description/generate-interview', data),
}

// ─── Chatbot API ───────────────────────────────────────────────────────────
export const chatbotAPI = {
  send: (message, session_id = null, context = null) =>
    api.post('/api/chatbot/message', { message, session_id, context }),
  history: () => api.get('/api/chatbot/history'),
  clearHistory: () => api.delete('/api/chatbot/history'),
}

// ─── Coding API ────────────────────────────────────────────────────────────
export const codingAPI = {
  problems: () => api.get('/api/coding/problems'),
  submit: (problem_id, language, code) =>
    api.post('/api/coding/submit', { problem_id, language, code }),
  getHint: (problem_id, hint_level = 'small', current_code = '') =>
    api.post('/api/coding/hint', { problem_id, hint_level, current_code }),
  review: (problem_id, language, code) =>
    api.post('/api/coding/review', { problem_id, language, code }),
}

// ─── System Design API ─────────────────────────────────────────────────────
export const systemDesignAPI = {
  problems: () => api.get('/api/system-design/problems'),
  submit: (problem_id, notes, components) =>
    api.post('/api/system-design/submit', { problem_id, notes, components }),
}

export default api
