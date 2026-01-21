"use client"

import { useAuthStore } from "@/stores/auth.store"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function RequireAuth({ children }: { children: React.ReactNode }) {
  const user = useAuthStore((state) => state.user)
  const router = useRouter()

  useEffect(() => {
    if (!user) router.push("/auth/login")
  }, [user, router])

  if (!user) return null
  return <>{children}</>
}
