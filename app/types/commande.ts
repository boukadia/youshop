import { Produit } from "./produit"
import { User } from "./user"

export type CommandeStatus = "PENDING" | "PROCESSING" | "PAID" | "SHIPPED" | "DELIVERED" | "CANCELLED"

export interface ComProd {
  id: number
  commandeId: number
  produitId: number
  produit?: Produit
  quantity: number
  price: number
}

export interface Commande {
  id: number
  userId: number
  user?: User
  produits: ComProd[]
  totalPrice: number
  status: CommandeStatus
  createdAt?: string
}

export interface CreateCommandeDto {
  produits: {
    produitId: number
    quantity: number
  }[]
  totalPrice: number
}

export interface UpdateCommandeDto {
  status?: CommandeStatus
  addProduits?: {
    produitId: number
    quantity: number
  }[]
  updateProduits?: {
    produitId: number
    quantity: number
  }[]
  removeProduitIds?: number[]
}
