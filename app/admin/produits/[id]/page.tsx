'use client'

import { useEffect, useState } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { produitService } from '@/services/produit.service'
import { categoryService } from '@/services/category.service'
import { Produit, Category } from '@/types/produit'

export default function EditProduitPage() {
  const router = useRouter()
  const params = useParams()
  const id = Number(params.id)
  
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [categories, setCategories] = useState<Category[]>([])
  const [produit, setProduit] = useState<Produit | null>(null)
  const [formData, setFormData] = useState({
    nom: '',
    description: '',
    prix: 0,
    categoryId: 0,
    isActive: true,
  })

  useEffect(() => {
    loadData()
  }, [id])

  const loadData = async () => {
    try {
      setLoading(true)
      const [produitData, categoriesData] = await Promise.all([
        produitService.getById(id),
        categoryService.getAll()
      ])
      setProduit(produitData)
      setCategories(categoriesData)
      setFormData({
        nom: produitData.nom,
        description: produitData.description,
        prix: produitData.prix,
        categoryId: produitData.categoryId,
        isActive: produitData.isActive,
      })
    } catch (error) {
      console.error('Erreur lors du chargement:', error)
      alert('Erreur lors du chargement du produit')
      router.push('/admin/produits')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.nom || !formData.description || !formData.categoryId) {
      alert('Veuillez remplir tous les champs obligatoires')
      return
    }

    try {
      setSaving(true)
    //   console.log("fdata",formData);
      
      await produitService.update(id, formData)
      alert('Produit mis à jour avec succès!')
      router.push('/admin/produits')
    } catch (error: any) {
      console.error('Erreur lors de la mise à jour:', error)
      alert(error.message || 'Erreur lors de la mise à jour du produit')
    } finally {
      setSaving(false)
    }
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
      <div className="p-6 max-w-4xl mx-auto">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-800">
          Produit non trouvé
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Modifier le produit</h1>
        <p className="text-gray-600 mt-2">ID: {produit.id} • SKU: {produit.inventory?.sku}</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow border border-gray-200 p-6">
        <div className="space-y-6">
          {/* Nom */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom du produit <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={formData.nom}
              onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Prix */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prix (DH) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={formData.prix}
                onChange={(e) => setFormData({ ...formData, prix: Number(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              />
            </div>

            {/* Catégorie */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Catégorie <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={formData.categoryId}
                onChange={(e) => setFormData({ ...formData, categoryId: Number(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              >
                <option value="">Sélectionner une catégorie</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nom}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Statut */}
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isActive}
                onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm font-medium text-gray-700">
                Produit actif (visible sur le site)
              </span>
            </label>
          </div>

          {/* Info stock */}
          {produit.inventory && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-sm font-medium text-gray-700 mb-2">Informations de stock</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">SKU:</span>
                  <span className="ml-2 font-medium">{produit.inventory.sku}</span>
                </div>
                <div>
                  <span className="text-gray-600">Quantité:</span>
                  <span className="ml-2 font-medium">{produit.inventory.quantity}</span>
                </div>
                <div>
                  <span className="text-gray-600">Réservé:</span>
                  <span className="ml-2 font-medium">{produit.inventory.reserved}</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Pour modifier le stock, utilisez la page de gestion des inventaires.
              </p>
            </div>
          )}
        </div>

        {/* Boutons */}
        <div className="mt-8 flex items-center justify-end gap-4">
          <button
            type="button"
            onClick={() => router.back()}
            className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition font-medium"
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? 'Enregistrement...' : 'Enregistrer'}
          </button>
        </div>
      </form>
    </div>
  )
}
