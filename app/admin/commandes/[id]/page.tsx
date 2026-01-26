'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'
import { commandeService } from '@/services/commande.service'
import { Commande, CommandeStatus } from '@/types/commande'

export default function CommandeDetailPage() {
  const router = useRouter()
  const params = useParams()
  const id = Number(params.id)
  
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)
  const [commande, setCommande] = useState<Commande | null>(null)
  const [selectedStatus, setSelectedStatus] = useState<CommandeStatus>('PENDING')

  useEffect(() => {
    loadCommande()
  }, [id])

  const loadCommande = async () => {
    try {
      setLoading(true)
      const data = await commandeService.getById(id)
      setCommande(data)
      setSelectedStatus(data.status)
    } catch (error) {
      console.error('Erreur lors du chargement:', error)
      alert('Erreur lors du chargement de la commande')
      router.push('/admin/commandes')
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateStatus = async () => {
    if (!commande) return

    if (selectedStatus === commande.status) {
      alert('Le statut est déjà à jour')
      return
    }

    try {
      setUpdating(true)
      await commandeService.update(id, { status: selectedStatus })
      alert('Statut mis à jour avec succès!')
      loadCommande() // Recharger les données
    } catch (error: any) {
      console.error('Erreur lors de la mise à jour:', error)
      alert(error.message || 'Erreur lors de la mise à jour du statut')
    } finally {
      setUpdating(false)
    }
  }

  const getStatusBadgeClass = (status: string) => {
    const statusClasses: Record<string, string> = {
      PENDING: 'bg-yellow-100 text-yellow-800',
      PROCESSING: 'bg-blue-100 text-blue-800',
      PAID: 'bg-green-100 text-green-800',
      SHIPPED: 'bg-purple-100 text-purple-800',
      DELIVERED: 'bg-green-100 text-green-800',
      CANCELLED: 'bg-red-100 text-red-800',
    }
    return statusClasses[status] || 'bg-gray-100 text-gray-800'
  }

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      PENDING: 'En attente',
      PROCESSING: 'En traitement',
      PAID: 'Payée',
      SHIPPED: 'Expédiée',
      DELIVERED: 'Livrée',
      CANCELLED: 'Annulée',
    }
    return labels[status] || status
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!commande) {
    return (
      <div className="p-6 max-w-7xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          Commande non trouvée
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* En-tête */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Commande #{String(commande.id).slice(0, 8)}
            </h1>
            <p className="text-gray-600 mt-2">
              {commande.createdAt && new Date(commande.createdAt).toLocaleString('fr-FR')}
            </p>
          </div>
          <Link
            href="/admin/commandes"
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Retour aux commandes
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Informations principales */}
        <div className="lg:col-span-2 space-y-6">
          {/* Statut et mise à jour */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Gestion du statut</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Statut actuel
                </label>
                <span
                  className={`inline-flex px-4 py-2 rounded-full text-sm font-semibold ${getStatusBadgeClass(
                    commande.status
                  )}`}
                >
                  {getStatusLabel(commande.status)}
                </span>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Changer le statut
                </label>
                <div className="flex gap-3">
                  <select
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value as CommandeStatus)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  >
                    <option value="PENDING">En attente</option>
                    <option value="PROCESSING">En traitement</option>
                    <option value="PAID">Payée</option>
                    <option value="SHIPPED">Expédiée</option>
                    <option value="DELIVERED">Livrée</option>
                    <option value="CANCELLED">Annulée</option>
                  </select>
                  <button
                    onClick={handleUpdateStatus}
                    disabled={updating || selectedStatus === commande.status}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {updating ? 'Mise à jour...' : 'Mettre à jour'}
                  </button>
                </div>
                <p className="mt-2 text-sm text-gray-500">
                  Le client sera notifié du changement de statut
                </p>
              </div>
            </div>
          </div>

          {/* Produits commandés */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Produits commandés</h2>
            
            <div className="space-y-4">
              {commande.produits && commande.produits.length > 0 ? (
                commande.produits.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded flex items-center justify-center">
                      <span className="text-2xl">📦</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">
                        {item.produit?.nom || 'Produit'}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {item.produit?.description}
                      </p>
                      <div className="flex items-center gap-4 mt-2 text-sm">
                        <span className="text-gray-600">
                          Quantité: <span className="font-medium">{item.quantity}</span>
                        </span>
                        <span className="text-gray-600">
                          Prix unitaire: <span className="font-medium">{item.produit?.prix.toFixed(2)} DH</span>
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-blue-600">
                        {item.price.toFixed(2)} DH
                      </p>
                      <p className="text-xs text-gray-500">Total</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">Aucun produit dans cette commande</p>
              )}
            </div>

            {/* Total */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-900">Total de la commande</span>
                <span className="text-2xl font-bold text-blue-600">
                  {(commande.totalPrice || 0).toFixed(2)} DH
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Informations client */}
        <div className="space-y-6">
          {/* Client */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Informations client</h2>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold">
                  {commande.user?.name?.charAt(0).toUpperCase() || '?'}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{commande.user?.name || 'N/A'}</p>
                  <p className="text-sm text-gray-600">{commande.user?.email || 'N/A'}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200 space-y-3">
                <div>
                  <p className="text-xs text-gray-500 uppercase">ID Client</p>
                  <p className="font-medium text-gray-900">{commande.userId}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase">Rôle</p>
                  <span
                    className={`inline-flex px-2 py-1 rounded-full text-xs font-semibold ${
                      commande.user?.role === 'ADMIN'
                        ? 'bg-purple-100 text-purple-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {commande.user?.role === 'ADMIN' ? 'Administrateur' : 'Client'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Résumé de la commande */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Résumé</h2>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">ID Commande</span>
                <span className="font-medium">#{String(commande.id)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Nombre d'articles</span>
                <span className="font-medium">{commande.produits?.length || 0}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Statut</span>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusBadgeClass(commande.status)}`}>
                  {getStatusLabel(commande.status)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-gray-200">
                <span className="font-semibold text-gray-900">Total</span>
                <span className="font-bold text-blue-600">{(commande.totalPrice || 0).toFixed(2)} DH</span>
              </div>
            </div>
          </div>

          {/* Timeline de statut */}
          <div className="bg-white rounded-lg shadow border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Progression</h2>
            
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-200"></div>
              
              <div className="space-y-4">
                {['PENDING', 'PROCESSING', 'PAID', 'SHIPPED', 'DELIVERED'].map((status, index) => {
                  const isCompleted = ['PENDING', 'PROCESSING', 'PAID', 'SHIPPED', 'DELIVERED']
                    .indexOf(commande.status) >= index
                  const isCurrent = commande.status === status
                  
                  return (
                    <div key={status} className="relative flex items-center gap-3">
                      <div
                        className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center ${
                          isCompleted
                            ? 'bg-green-500 text-white'
                            : 'bg-gray-200 text-gray-500'
                        } ${isCurrent ? 'ring-4 ring-blue-200' : ''}`}
                      >
                        {isCompleted ? (
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        ) : (
                          <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                        )}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${isCurrent ? 'text-blue-600' : 'text-gray-900'}`}>
                          {getStatusLabel(status)}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
