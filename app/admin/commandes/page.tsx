'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { commandeService } from '@/services/commande.service'
import { Commande } from '@/types/commande'

export default function CommandesPage() {
  const [commandes, setCommandes] = useState<Commande[]>([])
  const [loading, setLoading] = useState(true)
  const [filterStatus, setFilterStatus] = useState<string>('ALL')

  useEffect(() => {
    loadCommandes()
  }, [])

  const loadCommandes = async () => {
    try {
      setLoading(true)
      const data = await commandeService.getAll()
      setCommandes(data)
    } catch (error) {
      console.error('Erreur lors du chargement des commandes:', error)
    } finally {
      setLoading(false)
    }
  }
console.log("com",commandes);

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

  const filteredCommandes = filterStatus === 'ALL'
    ? commandes
    : commandes.filter((cmd) => cmd.status === filterStatus)

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Gestion des commandes</h1>
        <p className="text-gray-600 mt-2">Gérez toutes les commandes de votre boutique</p>
      </div>

      {/* Filtres */}
      <div className="bg-white rounded-lg shadow border border-gray-200 p-4 mb-6">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterStatus('ALL')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filterStatus === 'ALL'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Toutes ({commandes.length})
          </button>
          <button
            onClick={() => setFilterStatus('PENDING')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filterStatus === 'PENDING'
                ? 'bg-yellow-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            En attente ({commandes.filter((c) => c.status === 'PENDING').length})
          </button>
          <button
            onClick={() => setFilterStatus('PROCESSING')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filterStatus === 'PROCESSING'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            En traitement ({commandes.filter((c) => c.status === 'PROCESSING').length})
          </button>
          <button
            onClick={() => setFilterStatus('PAID')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filterStatus === 'PAID'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Payées ({commandes.filter((c) => c.status === 'PAID').length})
          </button>
          <button
            onClick={() => setFilterStatus('CONFIRMED')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filterStatus === 'CONFIRMED'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Confirmées ({commandes.filter((c) => c.status === 'CONFIRMED').length})
          </button>
          <button
            onClick={() => setFilterStatus('SHIPPED')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filterStatus === 'SHIPPED'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Expédiées ({commandes.filter((c) => c.status === 'SHIPPED').length})
          </button>
          <button
            onClick={() => setFilterStatus('DELIVERED')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filterStatus === 'DELIVERED'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Livrées ({commandes.filter((c) => c.status === 'DELIVERED').length})
          </button>
          <button
            onClick={() => setFilterStatus('CANCELLED')}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              filterStatus === 'CANCELLED'
                ? 'bg-red-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Annulées ({commandes.filter((c) => c.status === 'CANCELLED').length})
          </button>
        </div>
      </div>

      {/* Liste des commandes */}
      <div className="bg-white rounded-lg shadow border border-gray-200">
        {filteredCommandes.length === 0 ? (
          <div className="p-12 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune commande</h3>
            <p className="mt-1 text-sm text-gray-500">
              {filterStatus === 'ALL'
                ? 'Aucune commande pour le moment.'
                : `Aucune commande avec le statut "${getStatusLabel(filterStatus)}".`}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Commande
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Client
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Articles
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredCommandes.map((commande) => (
                  <tr key={commande.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {String(commande.id).slice(0, 8)}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{commande.user?.name || 'N/A'}</div>
                      <div className="text-sm text-gray-500">{commande.user?.email || ''}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{commande.produits?.length || 0} article(s)</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {(commande.totalPrice || 0).toFixed(2)} DH
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadgeClass(
                          commande.status
                        )}`}
                      >
                        {getStatusLabel(commande.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {commande.createdAt
                        ? new Date(commande.createdAt).toLocaleDateString('fr-FR')
                        : 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link
                        href={`/admin/commandes/${commande.id}`}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        Voir détails
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Statistiques rapides */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <p className="text-sm text-gray-600">Total commandes</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{commandes.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <p className="text-sm text-gray-600">En attente</p>
          <p className="text-2xl font-bold text-yellow-600 mt-1">
            {commandes.filter((c) => c.status === 'PENDING').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <p className="text-sm text-gray-600">Revenus total</p>
          <p className="text-2xl font-bold text-green-600 mt-1">
            {commandes
              .filter((c) => c.status !== 'CANCELLED')
              .reduce((sum, c) => sum + (c.totalPrice || 0), 0)
              .toFixed(2)}{' '}
            DH
          </p>
        </div>
        <div className="bg-white rounded-lg shadow border border-gray-200 p-4">
          <p className="text-sm text-gray-600">Annulées</p>
          <p className="text-2xl font-bold text-red-600 mt-1">
            {commandes.filter((c) => c.status === 'CANCELLED').length}
          </p>
        </div>
      </div>
    </div>
  )
}
