'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { commandeService } from '@/services/commande.service'
import { produitService } from '@/services/produit.service'
import { Commande } from '@/types/commande'
import { Produit } from '@/types/produit'

interface DashboardStats {
  totalCommandes: number
  commandesPendantes: number
  totalProduits: number
  produitsEnRupture: number
  revenusTotal: number
  commandesAujourdhui: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCommandes: 0,
    commandesPendantes: 0,
    totalProduits: 0,
    produitsEnRupture: 0,
    revenusTotal: 0,
    commandesAujourdhui: 0,
  })
  const [recentCommandes, setRecentCommandes] = useState<Commande[]>([])
  const [produitsPopulaires, setProduitsPopulaires] = useState<Produit[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      setLoading(true)
      const [commandes, produits] = await Promise.all([
        commandeService.getAll(),
        produitService.getAll(),
      ])

      // Calculer les statistiques
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      const commandesAujourdhui = commandes.filter((cmd) => {
        const cmdDate = new Date(cmd.createdAt || '')
        cmdDate.setHours(0, 0, 0, 0)
        return cmdDate.getTime() === today.getTime()
      })

      const commandesPendantes = commandes.filter(
        (cmd) => cmd.status === 'PENDING' || cmd.status === 'PROCESSING'
      )

      const produitsEnRupture = produits.filter((p) => p.inventory?.quantity === 0)

      const revenusTotal = commandes
        .filter((cmd) => cmd.status !== 'CANCELLED')
        .reduce((sum, cmd) => sum + (cmd.totalPrice || 0), 0)

      setStats({
        totalCommandes: commandes.length,
        commandesPendantes: commandesPendantes.length,
        totalProduits: produits.length,
        produitsEnRupture: produitsEnRupture.length,
        revenusTotal,
        commandesAujourdhui: commandesAujourdhui.length,
      })

      setRecentCommandes(
        commandes
          .sort((a, b) => {
            const dateA = new Date(a.createdAt || '').getTime()
            const dateB = new Date(b.createdAt || '').getTime()
            return dateB - dateA
          })
          .slice(0, 5)
      )

      // Produits populaires (produits avec peu de stock)
      setProduitsPopulaires(
        produits
          .filter((p) => (p.inventory?.quantity || 0) > 0)
          .sort((a, b) => (a.inventory?.quantity || 0) - (b.inventory?.quantity || 0))
          .slice(0, 5)
      )
    } catch (error) {
      console.error('Erreur lors du chargement des données:', error)
    } finally {
      setLoading(false)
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

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Tableau de bord Admin</h1>
        <p className="text-gray-600 mt-2">Vue d'ensemble de votre boutique</p>
      </div>

      {/* Statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Commandes totales</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalCommandes}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <Link href="/admin/commandes" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
              Voir toutes →
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Commandes en attente</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.commandesPendantes}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">Nécessitent votre attention</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Revenus totaux</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.revenusTotal.toFixed(2)} DH</p>
            </div>
            <div className="bg-green-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">Toutes commandes validées</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Produits totaux</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.totalProduits}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
          </div>
          <div className="mt-4">
            <Link href="/admin/produits" className="text-sm text-blue-600 hover:text-blue-800 font-medium">
              Gérer produits →
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Produits en rupture</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.produitsEnRupture}</p>
            </div>
            <div className="bg-red-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">Nécessitent un réapprovisionnement</p>
        </div>

        <div className="bg-white rounded-lg shadow p-6 border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Commandes aujourd'hui</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{stats.commandesAujourdhui}</p>
            </div>
            <div className="bg-indigo-100 p-3 rounded-full">
              <svg className="w-8 h-8 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <p className="text-sm text-gray-500 mt-4">Nouvelles commandes du jour</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Commandes récentes */}
        <div className="bg-white rounded-lg shadow border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Commandes récentes</h2>
          </div>
          <div className="p-6">
            {recentCommandes.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Aucune commande</p>
            ) : (
              <div className="space-y-4">
                {recentCommandes.map((commande) => (
                  <div
                    key={commande.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <p className="font-medium text-gray-900">
                          Commande #{String(commande.id).slice(0, 8)}
                        </p>
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(
                            commande.status
                          )}`}
                        >
                          {getStatusLabel(commande.status)}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        {commande.produits?.length || 0} produit(s) • {(commande.totalPrice || 0).toFixed(2)} DH
                      </p>
                      {commande.createdAt && (
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(commande.createdAt).toLocaleDateString('fr-FR')}
                        </p>
                      )}
                    </div>
                    <Link
                      href={`/admin/commandes/${commande.id}`}
                      className="ml-4 text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Voir →
                    </Link>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-6 text-center">
              <Link
                href="/admin/commandes"
                className="text-blue-600 hover:text-blue-800 font-medium text-sm"
              >
                Voir toutes les commandes →
              </Link>
            </div>
          </div>
        </div>

        {/* Produits à surveiller */}
        <div className="bg-white rounded-lg shadow border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Stock faible</h2>
          </div>
          <div className="p-6">
            {produitsPopulaires.length === 0 ? (
              <p className="text-gray-500 text-center py-8">Aucun produit</p>
            ) : (
              <div className="space-y-4">
                {produitsPopulaires.map((produit) => (
                  <div
                    key={produit.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{produit.nom}</p>
                      <p className="text-sm text-gray-600 mt-1">{produit.prix.toFixed(2)} DH</p>
                      <div className="flex items-center gap-2 mt-2">
                        <span
                          className={`px-2 py-1 rounded text-xs font-medium ${
                            (produit.inventory?.quantity || 0) <= 5
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          Stock: {produit.inventory?.quantity || 0}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <div className="mt-6 text-center">
              <Link
                href="/admin/produits"
                className="text-blue-600 hover:text-blue-800 font-medium text-sm"
              >
                Gérer tous les produits →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Actions rapides */}
      <div className="mt-8 bg-white rounded-lg shadow border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Actions rapides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/admin/produits"
            className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
          >
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span className="font-medium text-blue-900">Ajouter un produit</span>
          </Link>

          <Link
            href="/admin/commandes"
            className="flex items-center gap-3 p-4 bg-green-50 rounded-lg hover:bg-green-100 transition"
          >
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="font-medium text-green-900">Gérer commandes</span>
          </Link>

          <Link
            href="/admin/users"
            className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg hover:bg-purple-100 transition"
          >
            <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <span className="font-medium text-purple-900">Gérer utilisateurs</span>
          </Link>

          <Link
            href="/admin/notifications"
            className="flex items-center gap-3 p-4 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition"
          >
            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <span className="font-medium text-yellow-900">Notifications</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
