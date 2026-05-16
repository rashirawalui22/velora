import api from './api'

export const adminService = {
  getAnalytics: async () => {
    const response = await api.get('/admin/analytics')
    return response.data
  },

  getUsers: async (params = {}) => {
    const response = await api.get('/admin/users', { params })
    return response.data
  },

  updateUserRole: async (userId, role) => {
    const response = await api.put(`/admin/users/${userId}/role`, { role })
    return response.data
  },
}
