import api from "@/lib/axios"
import { Category } from "@/types/produit"

interface CreateCategoryDto {
  nom: string
}

interface UpdateCategoryDto {
  nom?: string
}

class CategoryService {
  async getAll(): Promise<Category[]> {
    const response = await api.get<Category[]>("/categories")
    return response.data
  }

  async getById(id: number): Promise<Category> {
    const response = await api.get<Category>(`/categories/${id}`)
    return response.data
  }

  async create(data: CreateCategoryDto): Promise<Category> {
    const response = await api.post<Category>("/categories", data)
    return response.data
  }

  async update(id: number, data: UpdateCategoryDto): Promise<Category> {
    const response = await api.put<Category>(`/categories/${id}`, data)
    return response.data
  }

  async delete(id: number): Promise<void> {
    await api.delete(`/categories/${id}`)
  }
}

export const categoryService = new CategoryService()
