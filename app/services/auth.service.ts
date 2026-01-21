import api from "@/lib/axios"
import axios from "axios"

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  email: string
  password: string
  name: string
}

export interface AuthResponse {
  user: {
    id: string
    email: string
    name: string
    role: "USER" | "ADMIN"
  }
  token: string
}

class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>("/auth/login", credentials)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || "Erreur de connexion")
      }
      throw new Error("Erreur de connexion")
    }
  }

  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>("/auth/register", data)
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || "Erreur d'inscription")
      }
      throw new Error("Erreur d'inscription")
    }
    }

  async forgotPassword(email: string): Promise<{ message: string }> {
    try {
      const response = await api.post<{ message: string }>("/auth/forgot-password", { email })
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || "Erreur lors de l'envoi du mail")
      }
      throw new Error("Erreur lors de l'envoi du mail")
    }
  }

  async resetPassword(token: string, password: string): Promise<{ message: string }> {
    try {
      const response = await api.post<{ message: string }>("/auth/reset-password", { token, password })
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || "Erreur lors de la réinitialisation")
      }
      throw new Error("Erreur lors de la réinitialisation")
    }
  }

  async getProfile(): Promise<AuthResponse["user"]> {
    try {
      const response = await api.get<AuthResponse["user"]>("/auth/profile")
      return response.data
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(error.response?.data?.message || "Erreur lors de la récupération du profil")
      }
      throw new Error("Erreur lors de la récupération du profil")
    }
  }
}

export const authService = new AuthService()
