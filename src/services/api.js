import axios from 'axios'
import toast from 'react-hot-toast'

const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

api.interceptors.response.use(
  res => res,
  err => {
    const msg = err.response?.data?.message || err.response?.data?.error || 'Something went wrong'
    toast.error(msg)
    return Promise.reject(err)
  }
)

// ── Employees ──────────────────────────────────────────────
export const employeeApi = {
  getAll: (params) => api.get('/employees', { params }),
  search: (params) => api.get('/employees/search', { params }),
  getById: (id) => api.get(`/employees/${id}`),
  create: (data) => api.post('/employees', data),
  update: (id, data) => api.put(`/employees/${id}`, data),
  delete: (id) => api.delete(`/employees/${id}`),
  getDashboardStats: () => api.get('/employees/dashboard/stats'),
}

// ── Departments ────────────────────────────────────────────
export const departmentApi = {
  getAll: () => api.get('/departments'),
  getById: (id) => api.get(`/departments/${id}`),
  create: (data) => api.post('/departments', data),
  update: (id, data) => api.put(`/departments/${id}`, data),
  delete: (id) => api.delete(`/departments/${id}`),
}

export default api
