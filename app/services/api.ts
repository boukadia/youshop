import api from "@/lib/axios"
import axios, { AxiosRequestConfig } from "axios"

class ApiService {
  async get<T>(endpoint: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await api.get<T>(endpoint, config)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || `Erreur: ${error.message}`)
      }
      throw new Error("Une erreur est survenue")
    }
  }

  async post<T>(endpoint: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await api.post<T>(endpoint, data, config)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || `Erreur: ${error.message}`)
      }
      throw new Error("Une erreur est survenue")
    }
  }

  async put<T>(endpoint: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await api.put<T>(endpoint, data, config)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || `Erreur: ${error.message}`)
      }
      throw new Error("Une erreur est survenue")
    }
  }

  async patch<T>(endpoint: string, data?: unknown, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await api.patch<T>(endpoint, data, config)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || `Erreur: ${error.message}`)
      }
      throw new Error("Une erreur est survenue")
    }
  }

  async delete<T>(endpoint: string, config?: AxiosRequestConfig): Promise<T> {
    try {
      const response = await api.delete<T>(endpoint, config)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || `Erreur: ${error.message}`)
      }
      throw new Error("Une erreur est survenue")
    }
  }
}

export const apiService = new ApiService()
