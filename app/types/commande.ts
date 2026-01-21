import { Produit } from "./produit"
import { User } from "./user"

export type CommandeStatus = "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED"

export interface CommandeItem {
  id: string
  produitId: string
  produit?: Produit
  quantite: number
  prix: number
}

export interface Commande {
  id: string
  userId: string
  user?: User
  items: CommandeItem[]
  total: number
  status: CommandeStatus
  adresseLivraison: string
  telephone: string
  createdAt?: string
  updatedAt?: string
}

export interface CreateCommandeDto {
  items: {
    produitId: string
    quantite: number
  }[]
  adresseLivraison: string
  telephone: string
}

export interface UpdateCommandeDto {
  status?: CommandeStatus
  adresseLivraison?: string
  telephone?: string
}
