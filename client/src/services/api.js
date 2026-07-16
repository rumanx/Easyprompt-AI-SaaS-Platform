import axios from 'axios'
import { getAnonUserId } from '../utils/anonUser.js'

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL || ''
})

api.interceptors.request.use((config) => {
  config.headers = config.headers || {}
  config.headers['x-user-id'] = getAnonUserId()
  return config
})

export default api
