"use client"

import { useAuthStore } from "@/stores/auth.store"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuthStore()
  const router = useRouter()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleLogout = () => {
    logout()
    router.push("/auth/login")
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-xl font-bold text-gray-900">
              YouShop
            </Link>
            <div className="hidden md:flex space-x-4">
              <Link href="/shop/produits" className="text-gray-700 hover:text-gray-900 px-3 py-2">
                Produits
              </Link>
              {mounted && isAuthenticated() && (
                <>
                  <Link href="/shop/cart" className="text-gray-700 hover:text-gray-900 px-3 py-2">
                    Panier
                  </Link>
                  {user?.role === "ADMIN" && (
                    <Link href="/admin" className="text-gray-700 hover:text-gray-900 px-3 py-2">
                      Admin
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {!mounted ? (
              // Render a placeholder during SSR to match the initial state
              <>
                <Link
                  href="/auth/login"
                  className="text-gray-700 hover:text-gray-900 px-3 py-2"
                >
                  Connexion
                </Link>
                <Link
                  href="/auth/register"
                  className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
                >
                  Inscription
                </Link>
              </>
            ) : isAuthenticated() ? (
              <>
                <span className="text-sm text-gray-700">
                  Bonjour, <span className="font-medium">{user?.name}</span>
                </span>
                <button
                  onClick={handleLogout}
                  className="bg-gray-800 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition"
                >
                  Déconnexion
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="text-gray-700 hover:text-gray-900 px-3 py-2"
                >
                  Connexion
                </Link>
                <Link
                  href="/auth/register"
                  className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition"
                >
                  Inscription
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
