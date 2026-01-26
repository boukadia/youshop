'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { produitService } from '@/services/produit.service'
import { Produit } from '@/types/produit'
import { useCartStore } from '@/stores/cart.store'

export default function ProduitDetailPage() {
  const router = useRouter()
  const params = useParams()
  const id = Number(params.id)
  const { addItem } = useCartStore()
  
  const [produit, setProduit] = useState<Produit | null>(null)
  const [loading, setLoading] = useState(true)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    loadProduit()
  }, [id])

  const loadProduit = async () => {
    try {
      setLoading(true)
      const data = await produitService.getById(id)
      setProduit(data)
    } catch (error) {
      console.error('Erreur lors du chargement:', error)
      alert('Produit non trouvé')
      router.push('/shop/produits')
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (!produit) return
    
    if (produit.inventory && produit.inventory.quantity < quantity) {
      alert('Quantité demandée non disponible en stock')
      return
    }

    addItem({
      id: produit.id,
      nom: produit.nom,
      prix: produit.prix,
      quantity: quantity,
      image: undefined,
    })

    alert('Produit ajouté au panier!')
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!produit) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Produit non trouvé</h2>
          <Link href="/shop/produits" className="text-blue-600 hover:text-blue-800">
            Retour aux produits
          </Link>
        </div>
      </div>
    )
  }

  const inStock = produit.inventory && produit.inventory.quantity > 0
  const lowStock = produit.inventory && produit.inventory.quantity <= 5 && produit.inventory.quantity > 0

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8 flex items-center gap-2 text-sm text-gray-600">
          <Link href="/" className="hover:text-blue-600">Accueil</Link>
          <span>/</span>
          <Link href="/shop/produits" className="hover:text-blue-600">Produits</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium">{produit.nom}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="relative aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
              <div className="text-9xl">📦</div>
              
              {/* Badges */}
              {!inStock && (
                <span className="absolute top-4 right-4 bg-red-500 text-white text-sm font-bold px-4 py-2 rounded-lg">
                  Rupture de stock
                </span>
              )}
              {lowStock && (
                <span className="absolute top-4 right-4 bg-yellow-500 text-white text-sm font-bold px-4 py-2 rounded-lg">
                  Stock limité
                </span>
              )}
            </div>
          </div>

          {/* Informations */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            {/* Catégorie */}
            {produit.category && (
              <span className="inline-block bg-blue-100 text-blue-800 text-sm font-medium px-3 py-1 rounded-full mb-4">
                {produit.category.nom}
              </span>
            )}

            {/* Titre */}
            <h1 className="text-4xl font-bold text-gray-900 mb-4">{produit.nom}</h1>

            {/* Prix */}
            <div className="mb-6">
              <span className="text-4xl font-bold text-blue-600">{produit.prix.toFixed(2)} DH</span>
            </div>

            {/* Description */}
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-2">Description</h2>
              <p className="text-gray-600 leading-relaxed">{produit.description}</p>
            </div>

            {/* Stock */}
            <div className="mb-6 flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">Disponibilité:</span>
              {inStock ? (
                <span className="text-green-600 font-medium">
                  En stock ({produit.inventory.quantity} disponibles)
                </span>
              ) : (
                <span className="text-red-600 font-medium">Rupture de stock</span>
              )}
            </div>

            {/* SKU */}
            {produit.inventory && (
              <div className="mb-6">
                <span className="text-sm text-gray-500">SKU: {produit.inventory.sku}</span>
              </div>
            )}

            {/* Quantité et Panier */}
            {inStock && (
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantité
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 bg-gray-200 rounded-lg hover:bg-gray-300 transition font-bold"
                    >
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      max={produit.inventory?.quantity || 999}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Math.min(Number(e.target.value), produit.inventory?.quantity || 999)))}
                      className="w-20 text-center border border-gray-300 rounded-lg py-2 font-medium"
                    />
                    <button
                      onClick={() => setQuantity(Math.min(produit.inventory?.quantity || 999, quantity + 1))}
                      className="w-10 h-10 bg-gray-200 rounded-lg hover:bg-gray-300 transition font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full bg-blue-600 text-white py-4 rounded-lg hover:bg-blue-700 transition font-semibold text-lg flex items-center justify-center gap-2"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Ajouter au panier
                </button>
              </div>
            )}

            {/* Informations supplémentaires */}
            <div className="border-t pt-6 space-y-3">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Livraison rapide partout au Maroc
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Paiement 100% sécurisé
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Retour sous 14 jours
              </div>
            </div>
          </div>
        </div>

        {/* Informations détaillées */}
        <div className="mt-12 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Détails du produit</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Informations générales</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Prix:</dt>
                  <dd className="font-medium">{produit.prix.toFixed(2)} DH</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Catégorie:</dt>
                  <dd className="font-medium">{produit.category?.nom || 'N/A'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">SKU:</dt>
                  <dd className="font-medium">{produit.inventory?.sku || 'N/A'}</dd>
                </div>
              </dl>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Disponibilité</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-600">En stock:</dt>
                  <dd className="font-medium">{produit.inventory?.quantity || 0}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Réservé:</dt>
                  <dd className="font-medium">{produit.inventory?.reserved || 0}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">Statut:</dt>
                  <dd className={`font-medium ${produit.isActive ? 'text-green-600' : 'text-red-600'}`}>
                    {produit.isActive ? 'Actif' : 'Inactif'}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
