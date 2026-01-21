export interface Produit {
  id: string
  nom: string
  description: string
  prix: number
  image?: string
  stock: number
  categorie?: string
  createdAt?: string
  updatedAt?: string
}

export interface CreateProduitDto {
  nom: string
  description: string
  prix: number
  image?: string
  stock: number
  categorie?: string
}

export interface UpdateProduitDto {
  nom?: string
  description?: string
  prix?: number
  image?: string
  stock?: number
  categorie?: string
}
