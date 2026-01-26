"use client"

import { useAuthStore } from "@/stores/auth.store"
import { useEffect, useState } from "react"
import Link from "next/link"
import { produitService } from "@/services/produit.service"
import { Produit } from "@/types/produit"

export default function Home() {
  const { user, isAuthenticated } = useAuthStore()
  const [produits, setProduits] = useState<Produit[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProduits()
  }, [])

  const loadProduits = async () => {
    try {
      setLoading(true)
      const data = await produitService.getAll()
      // Afficher seulement les 8 premiers produits actifs
      setProduits(data.filter(p => p.isActive).slice(0, 8))
    } catch (error) {
      console.error('Erreur lors du chargement des produits:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Bienvenue sur <span className="text-blue-600">YouShop</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Découvrez notre collection de produits exceptionnels. Une expérience d&apos;achat simple et rapide.
          </p>
          
          {isAuthenticated() ? (
            <div className="space-y-4">
              <p className="text-lg text-gray-700">
                Bonjour <span className="font-semibold">{user?.name}</span> ! 👋
              </p>
              <div className="flex justify-center gap-4">
                <Link
                  href="/shop/produits"
                  className="inline-block bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition font-medium"
                >
                  Parcourir les produits
                </Link>
                <Link
                  href="/shop/cart"
                  className="inline-block bg-white border-2 border-black text-black px-8 py-3 rounded-lg hover:bg-gray-50 transition font-medium"
                >
                  Mon panier
                </Link>
              </div>
            </div>
          ) : (
            <div className="flex justify-center gap-4">
              <Link
                href="/auth/register"
                className="inline-block bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition font-medium"
              >
                Créer un compte
              </Link>
              <Link
                href="/auth/login"
                className="inline-block bg-white border-2 border-black text-black px-8 py-3 rounded-lg hover:bg-gray-50 transition font-medium"
              >
                Se connecter
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Produits Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos produits populaires
          </h2>
          <p className="text-lg text-gray-600">
            Découvrez notre sélection de produits exceptionnels
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        ) : produits.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">Aucun produit disponible pour le moment</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {produits.map((produit) => (
                <div
                  key={produit.id}
                  className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <div className="relative h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                    <div className="text-6xl">📦</div>
                    {produit.inventory && produit.inventory.quantity <= 5 && produit.inventory.quantity > 0 && (
                      <span className="absolute top-2 right-2 bg-yellow-500 text-white text-xs font-bold px-2 py-1 rounded">
                        Stock faible
                      </span>
                    )}
                    {produit.inventory && produit.inventory.quantity === 0 && (
                      <span className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                        Rupture
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 truncate">
                      {produit.nom}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {produit.description}
                    </p>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl font-bold text-blue-600">
                        {produit.prix.toFixed(2)} DH
                      </span>
                      {produit.inventory && (
                        <span className="text-sm text-gray-500">
                          Stock: {produit.inventory.quantity}
                        </span>
                      )}
                    </div>
                    {produit.category && (
                      <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded mb-3">
                        {produit.category.nom}
                      </span>
                    )}
                    <Link
                      href={`/shop/produits/${produit.id}`}
                      className="block w-full bg-blue-600 text-white text-center py-2 rounded-lg hover:bg-blue-700 transition font-medium"
                    >
                      Voir détails
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Link
                href="/shop/produits"
                className="inline-block bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition font-medium"
              >
                Voir tous les produits →
              </Link>
            </div>
          </>
        )}
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-semibold mb-2">Livraison rapide</h3>
            <p className="text-gray-600">
              Recevez vos commandes en un temps record partout au Maroc
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-4xl mb-4">💳</div>
            <h3 className="text-xl font-semibold mb-2">Paiement sécurisé</h3>
            <p className="text-gray-600">
              Transactions 100% sécurisées pour votre tranquillité d&apos;esprit
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="text-4xl mb-4">⭐</div>
            <h3 className="text-xl font-semibold mb-2">Qualité garantie</h3>
            <p className="text-gray-600">
              Produits de qualité supérieure avec garantie satisfaction
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Prêt à commencer ?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Rejoignez des milliers de clients satisfaits
          </p>
          <Link
            href="/shop/produits"
            className="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-100 transition font-medium"
          >
            Voir les produits
          </Link>
        </div>
      </section>
    </div>
  )
}
