import api from './api'

export const wishlistService = {
  getWishlist: async () => {
    const response = await api.get('/wishlist')
    return response.data
  },

  add: async (productId) => {
    const response = await api.post('/wishlist', { productId })
    return response.data
  },

  remove: async (productId) => {
    const response = await api.delete(`/wishlist/${productId}`)
    return response.data
  },

  sync: async (productIds) => {
    const response = await api.post('/wishlist/sync', { productIds })
    return response.data
  },
}
