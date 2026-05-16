import api from './api'

export const orderService = {
  createOrder: async (data) => {
    const response = await api.post('/orders', data)
    return response.data
  },

  verifyPayment: async (data) => {
    const response = await api.post('/orders/verify', data)
    return response.data
  },

  demoPay: async (orderId) => {
    const response = await api.post(`/orders/${orderId}/demo-pay`)
    return response.data
  },

  getMyOrders: async () => {
    const response = await api.get('/orders/my')
    return response.data
  },

  getOrder: async (id) => {
    const response = await api.get(`/orders/${id}`)
    return response.data
  },

  getAllOrders: async () => {
    const response = await api.get('/orders')
    return response.data
  },

  updateOrderStatus: async (id, status) => {
    const response = await api.put(`/orders/${id}/status`, { status })
    return response.data
  },
}
