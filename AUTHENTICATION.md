# YouShop - Authentication System

## 🔐 Système d'authentification complet

Ce projet utilise **fetch API** au lieu d'axios pour toutes les requêtes HTTP.

## 📁 Structure

```
app/
├── auth/
│   ├── login/          # Page de connexion
│   ├── register/       # Page d'inscription
│   └── forget-password/ # Page mot de passe oublié
├── compenents/
│   ├── common/
│   │   └── Navbar.tsx  # Barre de navigation avec auth
│   └── guards/
│       ├── requireAuth.tsx   # Protection routes authentifiées
│       └── requireAdmin.tsx  # Protection routes admin
├── services/
│   ├── auth.service.ts      # Service d'authentification
│   ├── api.ts               # Client API avec fetch
│   ├── produit.service.ts   # Service produits
│   └── commande.service.ts  # Service commandes
├── stores/
│   ├── auth.store.ts        # Store Zustand pour l'auth
│   └── cart.store.ts        # Store panier
└── types/
    ├── user.ts              # Types utilisateur
    ├── produit.ts           # Types produit
    └── commande.ts          # Types commande
```

## 🚀 Fonctionnalités

### Authentification
- ✅ Connexion avec email/password
- ✅ Inscription
- ✅ Mot de passe oublié
- ✅ Persistance avec localStorage (Zustand)
- ✅ Guards pour routes protégées
- ✅ Déconnexion

### API Service
- ✅ Client fetch avec headers automatiques
- ✅ Gestion du token JWT
- ✅ Méthodes: GET, POST, PUT, PATCH, DELETE
- ✅ Gestion des erreurs

### Services
- ✅ AuthService: login, register, forgotPassword, getProfile
- ✅ ProduitService: CRUD produits
- ✅ CommandeService: CRUD commandes

## 🛠️ Utilisation

### 1. Configuration de l'API URL

Créez un fichier `.env.local` à la racine :

```env
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

### 2. Connexion

```tsx
import { authService } from "@/services/auth.service"
import { useAuthStore } from "@/stores/auth.store"

const { login } = useAuthStore()

const handleLogin = async () => {
  const response = await authService.login({ email, password })
  login(response.user, response.token)
}
```

### 3. Vérifier l'authentification

```tsx
import { useAuthStore } from "@/stores/auth.store"

const { user, isAuthenticated } = useAuthStore()

if (isAuthenticated()) {
  // Utilisateur connecté
}
```

### 4. Protéger une route

```tsx
import RequireAuth from "@/compenents/guards/requireAuth"

export default function ProtectedPage() {
  return (
    <RequireAuth>
      <div>Contenu protégé</div>
    </RequireAuth>
  )
}
```

### 5. Protéger une route admin

```tsx
import RequireAdmin from "@/compenents/guards/requireAdmin"

export default function AdminPage() {
  return (
    <RequireAdmin>
      <div>Dashboard Admin</div>
    </RequireAdmin>
  )
}
```

### 6. Utiliser les services

```tsx
import { produitService } from "@/services/produit.service"

// Récupérer tous les produits
const produits = await produitService.getAll()

// Créer un produit
const newProduit = await produitService.create({
  nom: "Produit",
  description: "Description",
  prix: 100,
  stock: 10
})
```

## 🔑 Store Auth

Le store utilise Zustand avec persistance :

```tsx
{
  user: {
    id: string
    email: string
    name: string
    role: "USER" | "ADMIN"
  },
  token: string,
  login: (user, token) => void,
  logout: () => void,
  isAuthenticated: () => boolean
}
```

## 📡 API Client

Le client API gère automatiquement :
- Headers Content-Type et Authorization
- Token JWT depuis le store
- Gestion des erreurs
- Paramètres de requête

```tsx
import { apiService } from "@/services/api"

// GET
const data = await apiService.get("/endpoint")

// POST
const result = await apiService.post("/endpoint", { data })

// PUT
const updated = await apiService.put("/endpoint/id", { data })

// DELETE
await apiService.delete("/endpoint/id")
```

## 🎨 UI Components

### Navbar
- Affiche le nom de l'utilisateur connecté
- Liens vers Login/Register si déconnecté
- Bouton de déconnexion
- Lien Admin pour les administrateurs

### Pages Auth
- Design moderne et responsive
- Gestion des erreurs
- États de chargement
- Validation des formulaires

## 📦 Dépendances

- Next.js 15
- React 19
- Zustand (state management)
- TypeScript
- Tailwind CSS

## 🔄 Workflow d'authentification

1. L'utilisateur se connecte via `/auth/login`
2. Le service envoie les credentials via fetch
3. L'API retourne `{ user, token }`
4. Le store sauvegarde les données (localStorage)
5. L'utilisateur est redirigé vers `/`
6. Le token est inclus dans toutes les requêtes suivantes

## 🛡️ Sécurité

- Token JWT stocké de manière sécurisée
- Guards pour routes protégées
- Vérification du rôle utilisateur
- Déconnexion automatique si token invalide

## 📝 Notes

- Tous les appels API utilisent **fetch** au lieu d'axios
- L'authentification est gérée côté client (Next.js App Router)
- Le token est automatiquement ajouté aux headers de toutes les requêtes
