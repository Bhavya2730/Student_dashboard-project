import axios from 'axios'

const API_BASE_URL = 'http://localhost:YOUR_BACKEND_PORT/api'

const api = axios.create({
  baseURL: API_BASE_URL,
})

export const studentAPI = {
  getProfile: () => api.get('/student/profile'),
  getCourses: () => api.get('/courses'),
  getAssignments: () => api.get('/assignments'),
  getGrades: () => api.get('/grades'),
}

export default api