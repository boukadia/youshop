import axios from "axios"
import { API_URL } from "@/lib/constants"

const api = axios.create({
  baseURL: API_URL,
})

api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const storedAuth = localStorage.getItem('youshop-auth')
    if (storedAuth) {
      try {
        const { state } = JSON.parse(storedAuth)
        const token = state?.token
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
      } catch (error) {
        // Silent fail
      }
    }
  }
  return config
})

export default api
