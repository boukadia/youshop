import api from "@/lib/axios"
import { User, UpdateUserDto } from "@/types/user"

class UserService {
  async getAll(): Promise<User[]> {
    const response = await api.get<User[]>("/users")
    return response.data
  }

  async getById(id: number): Promise<User> {
    const response = await api.get<User>(`/users/${id}`)
    return response.data
  }

  async update(id: number, data: UpdateUserDto): Promise<User> {
    // console.log("id",id);
    // console.log("data",data);
    
    const response = await api.put<User>(`/users/${id}`, data)
    return response.data
  }

  async delete(id: number): Promise<void> {
    await api.delete(`/users/${id}`)
  }
}

export const userService = new UserService()
