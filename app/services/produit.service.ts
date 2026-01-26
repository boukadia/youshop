import api from "@/lib/axios"
import { Produit, CreateProduitDto, UpdateProduitDto } from "@/types/produit"

class ProduitService {
  async getAll(): Promise<Produit[]> {
    const response = await api.get<Produit[]>("/produits")
    return response.data
  }

  async getById(id: number): Promise<Produit> {
    const response = await api.get<Produit>(`/produits/${id}`)
    return response.data
  }

  async create(data: CreateProduitDto): Promise<Produit> {
    const response = await api.post<Produit>("/produits", data)
    return response.data
  }

  async update(id: number, data: UpdateProduitDto): Promise<Produit> {
    const response = await api.put<Produit>(`/produits/${id}`, data)
    return response.data
  }

  async delete(id: number): Promise<void> {
    await api.delete(`/produits/${id}`)
  }

  async search(query: string): Promise<Produit[]> {
    const response = await api.get<Produit[]>("/produits/search", { params: { q: query } })
    return response.data
  }
}

export const produitService = new ProduitService()
