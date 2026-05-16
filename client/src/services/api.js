import axios from 'axios'
import { STORAGE_KEYS, getStorageItem } from '@/utils/storage'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

export let unauthorizedCallback = null

export function registerUnauthorizedCallback(callback) {
  unauthorizedCallback = callback
}

api.interceptors.request.use((config) => {
  const token = getStorageItem(STORAGE_KEYS.token)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && unauthorizedCallback) {
      unauthorizedCallback()
    }
    return Promise.reject(error)
  }
)

export default api
