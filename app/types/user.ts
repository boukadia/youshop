export type Role = "ADMIN" | "CLIENT"

export interface User {
  id: number
  email: string
  name: string
  role: Role
  createdAt?: string
  stripeAccountId?: string | null
}

export interface CreateUserDto {
  email: string
  name: string
  password: string
  role?: Role
}

export interface UpdateUserDto {
  email?: string
  name?: string
  role?: Role
}
