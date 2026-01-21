"use client"

import { useAuthStore } from "@/stores/auth.store"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function RequireAdmin({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((state) => state.user)
  const router = useRouter()

  useEffect(() => {
    if (!user) return router.push("/auth/login")
    if (user.role !== "ADMIN") router.push("/")
  }, [user, router])

  if (!user || user.role !== "ADMIN") return null
  return <>{children}</>
}
