"use client"

import { useAuthStore } from "@/stores/auth.store"
import Link from "next/link"

export default function Home() {
  const { user, isAuthenticated } = useAuthStore()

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
