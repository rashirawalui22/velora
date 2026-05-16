import api from './api'

export const aiService = {
  getSuggestions: async () => {
    const response = await api.get('/ai/suggestions')
    return response.data
  },

  chat: async (messages) => {
    const response = await api.post('/ai/chat', { messages })
    return response.data
  },
}
