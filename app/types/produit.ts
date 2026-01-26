export interface Category {
  id: number
  nom: string
  createdAt?: string
}

export interface Inventory {
  id: number
  productId: number
  sku: string
  quantity: number
  reserved: number
  createdAt?: string
}

export interface Produit {
  id: number
  nom: string
  description: string
  prix: number
  isActive: boolean
  categoryId: number
  category?: Category
  inventory?: Inventory
  createdAt?: string
}

export interface CreateProduitDto {
  nom: string
  description: string
  prix: number
  categoryId: number
  sku: string
  quantity?: number
  reserved?: number
}

export interface UpdateProduitDto {
  nom?: string
  description?: string
  prix?: number
  categoryId?: number
  isActive?: boolean
}
