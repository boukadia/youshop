import api from "@/lib/axios"
import { Commande, CreateCommandeDto, UpdateCommandeDto } from "@/types/commande"

class CommandeService {
  async getAll(): Promise<Commande[]> {
    const response = await api.get<Commande[]>("/commandes/all")
    return response.data
  }

  async getById(id: string): Promise<Commande> {
    const response = await api.get<Commande>(`/commandes/${id}`)
    return response.data
  }

  async getMyCommandes(): Promise<Commande[]> {
    const response = await api.get<Commande[]>("/commandes/me")
    return response.data
  }

  async create(data: CreateCommandeDto): Promise<Commande> {
    const response = await api.post<Commande>("/commandes", data)
    return response.data
  }

  async update(id: string, data: UpdateCommandeDto): Promise<Commande> {
    const response = await api.put<Commande>(`/commandes/${id}`, data)
    return response.data
  }

  async cancel(id: string): Promise<Commande> {
    const response = await api.post<Commande>(`/commandes/${id}/cancel`)
    return response.data
  }

  async delete(id: string): Promise<void> {
    await api.delete(`/commandes/${id}`)
  }
}

export const commandeService = new CommandeService()
