# 🏥 Pharmacie Nouvelle d'Ivry - Plateforme Digitale

Une plateforme complète de gestion pour pharmacie moderne avec interface web, système de rôles, et design bio-tech élégant.

## 🌟 Fonctionnalités Principales

### 👥 Système de Rôles (3 types d'utilisateurs)

#### 🔴 **ADMIN**
- Contrôle total de la plateforme
- Gestion complète des produits (CRUD)
- Gestion des stocks avec alertes automatiques
- Gestion des commandes
- Publication et édition du blog
- Création et gestion de l'annuaire (fournisseurs/partenaires/clients)
- Gestion des utilisateurs et modification des rôles
- Messagerie interne et clients
- Visioconférence
- Paramètres système

#### 🔵 **COLLABORATEUR**
- Consultation et édition limitée des produits
- Gestion des stocks (entrées/sorties)
- Gestion des commandes
- Création de brouillons blog (publication par admin)
- Consultation de l'annuaire (lecture seule)
- Messagerie interne et clients
- Visioconférence

#### 🟢 **CLIENT**
- Profil personnel
- Historique des commandes
- Envoi de messages aux équipes
- Prise de rendez-vous visio
- Upload de pièces jointes (ordonnances)

### 📦 Modules Fonctionnels

#### 1. **Dashboard**
- Statistiques en temps réel
- Alertes de stock faible
- Aperçu des activités récentes
- Widgets personnalisés par rôle

#### 2. **Gestion des Produits**
- Catalogue complet avec recherche
- Catégorisation
- Gestion des prix
- Images produits
- SEO optimisé (slug, meta)
- Statut actif/inactif

#### 3. **Gestion du Stock Intelligent**
- Mouvements d'entrée/sortie
- Historique complet des mouvements
- Alertes automatiques (seuil configurable)
- Rapports visuels
- Traçabilité complète

#### 4. **Système de Blog**
- Création d'articles avec éditeur riche
- Statut brouillon/publié
- Images de couverture
- SEO optimisé
- Gestion des auteurs

#### 5. **Annuaire Professionnel**
- Fournisseurs
- Partenaires
- Clients
- Informations complètes de contact
- Filtres et recherche

#### 6. **Messagerie Temps Réel**
- Conversations entre collaborateurs
- Messages clients ↔ équipe
- Notifications en temps réel
- Interface moderne type chat

#### 7. **Rendez-vous Vidéo**
- Prise de rendez-vous en ligne
- Téléconsultation intégrée
- Gestion du calendrier
- Statuts des rendez-vous

#### 8. **Gestion des Commandes**
- Suivi complet des commandes
- Statuts : En attente / En cours / Complété / Annulé
- Historique client
- Interface différenciée staff/client

## 🎨 Design System Bio-Tech

### Palette de Couleurs

```css
/* Primaires */
Vert Profond:    #1E6F3D
Vert Principal:  #2E9E4F
Vert Clair Bio:  #6BCB77

/* Secondaires */
Jaune Solaire:   #F4D35E
Jaune Doux:      #FFE88C

/* Accent */
Orange Vitalité: #F28C28
Orange Doux:     #FFB866

/* Neutres */
Blanc Cassé:     #FAFBF7
Gris Bio:        #E8EFEA
Gris Texte:      #2B2B2B
Gris Léger:      #6A6A6A
```

### Dégradés Signatures

```css
/* Hero Principal */
background: linear-gradient(135deg, #1E6F3D 0%, #2E9E4F 35%, #6BCB77 55%, #F4D35E 75%, #F28C28 100%);

/* Boutons */
background: linear-gradient(90deg, #2E9E4F, #6BCB77);

/* Sidebar */
background: linear-gradient(180deg, #1E6F3D, #2E9E4F);
```

### Principes Design

- **Bohème & Naturel** : Formes organiques, arrondis de 20-30px
- **Fluide & Léger** : Animations douces, transitions 300ms
- **Bio-tech** : Fusion de nature et technologie
- **Espace & Clarté** : Beaucoup d'espaces blancs, hiérarchie claire

## 🏗️ Architecture Technique

### Stack Technologique

**Frontend:**
- ⚛️ React 18 + TypeScript
- 🎨 Tailwind CSS
- 🛣️ React Router v7
- 📱 Design Responsive
- 🔄 Real-time avec Supabase

**Backend:**
- 🗄️ Supabase (PostgreSQL)
- 🔐 Supabase Auth (Email/Password)
- 🔒 Row Level Security (RLS)
- 📦 Supabase Storage
- ⚡ Real-time Subscriptions

### Base de Données

**Collections Principales:**
- `profiles` - Profils utilisateurs avec rôles
- `products` - Catalogue produits
- `categories` - Catégories de produits
- `stock_movements` - Historique mouvements stock
- `blog_posts` - Articles de blog
- `annuaire` - Annuaire professionnel
- `conversations` - Messagerie
- `messages` - Messages des conversations
- `appointments` - Rendez-vous visio
- `orders` - Commandes

## 🚀 Installation

### Prérequis

```bash
Node.js 18+
npm ou yarn
Compte Supabase
```

### Configuration

1. **Cloner le projet**
```bash
git clone <repository-url>
cd pharmacie-nouvelle-ivry
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configuration Supabase**

Le fichier `.env` contient déjà les variables Supabase :
```env
VITE_SUPABASE_URL=https://vwilwzlxvwocwnbboprf.supabase.co
VITE_SUPABASE_ANON_KEY=<votre-clé>
```

4. **Lancer le projet**
```bash
npm run dev
```

Le site sera accessible sur `http://localhost:5173`

## 📊 Structure du Projet

```
src/
├── components/
│   └── layout/
│       ├── DashboardLayout.tsx    # Layout principal dashboard
│       └── Sidebar.tsx            # Navigation latérale
├── contexts/
│   └── AuthContext.tsx            # Gestion authentification
├── lib/
│   └── supabase.ts               # Client Supabase
├── pages/
│   ├── Home.tsx                  # Page d'accueil publique
│   ├── Login.tsx                 # Connexion
│   ├── Register.tsx              # Inscription
│   ├── Dashboard.tsx             # Tableau de bord
│   ├── Products.tsx              # Gestion produits
│   ├── Stock.tsx                 # Gestion stock
│   ├── Orders.tsx                # Commandes
│   ├── Blog.tsx                  # Gestion blog
│   ├── Annuaire.tsx              # Annuaire
│   ├── Messagerie.tsx            # Chat
│   ├── Appointments.tsx          # Rendez-vous
│   ├── Users.tsx                 # Gestion utilisateurs
│   └── Settings.tsx              # Paramètres
├── styles/
│   └── theme.ts                  # Design system
├── App.tsx                       # Routing principal
└── main.tsx                      # Point d'entrée

```

## 🔐 Sécurité

### Row Level Security (RLS)

Toutes les tables sont protégées par RLS avec des politiques strictes :

- **Profiles** : Les utilisateurs peuvent uniquement voir/modifier leur profil
- **Products** : Lecture publique, modification admin/collaborateur
- **Stock** : Accès staff uniquement
- **Blog** : Lecture publique, création staff, publication admin
- **Annuaire** : Accès staff uniquement, création admin
- **Messages** : Uniquement participants de la conversation
- **Orders** : Clients voient leurs commandes, staff voit tout

### Authentification

- Email/Password via Supabase Auth
- Stockage sécurisé des tokens
- Sessions persistantes
- Redirection automatique selon rôle

## 📝 Création du Premier Admin

Pour créer le premier utilisateur admin :

1. S'inscrire via `/inscription`
2. Se connecter à Supabase Dashboard
3. Aller dans Authentication > Users
4. Trouver l'utilisateur créé
5. Dans la table `profiles`, modifier le champ `role` à `'admin'`

Ou exécuter ce SQL dans Supabase :

```sql
UPDATE profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'votre-email@example.com'
);
```

## 🎯 Utilisation

### Pour les Admins

1. **Créer l'annuaire**
   - Aller dans Annuaire
   - Ajouter fournisseurs, partenaires, clients

2. **Ajouter des produits**
   - Section Produits
   - Configurer le seuil d'alerte stock

3. **Gérer les stocks**
   - Faire des mouvements d'entrée/sortie
   - Surveiller les alertes

4. **Publier des articles**
   - Section Blog
   - Créer et publier

5. **Gérer l'équipe**
   - Section Utilisateurs
   - Modifier les rôles

### Pour les Collaborateurs

1. **Gérer le stock quotidien**
2. **Traiter les commandes**
3. **Créer des brouillons blog**
4. **Répondre aux messages clients**
5. **Consulter l'annuaire**

### Pour les Clients

1. **S'inscrire/Se connecter**
2. **Consulter ses commandes**
3. **Prendre un rendez-vous visio**
4. **Envoyer des messages**
5. **Mettre à jour son profil**

## 🔧 Scripts Disponibles

```bash
# Développement
npm run dev

# Build production
npm run build

# Preview build
npm run preview

# Linting
npm run lint

# Type checking
npm run typecheck
```

## 📦 Déploiement

### Build de Production

```bash
npm run build
```

Les fichiers seront générés dans `/dist`

### Hébergement Recommandé

- **Vercel** (recommandé) - Déploiement automatique
- **Netlify** - Configuration simple
- **Firebase Hosting** - Intégration Google

## 🎓 Guide de Contribution

1. Fork le projet
2. Créer une branche (`git checkout -b feature/AmazingFeature`)
3. Commit (`git commit -m 'Add AmazingFeature'`)
4. Push (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence propriétaire - © 2024 Pharmacie Nouvelle d'Ivry

## 🤝 Support

Pour toute question ou support :
- Email : contact@pharmacie-nouvelle-ivry.fr
- Tél : 01 23 45 67 89

## 🚦 Roadmap

### Phase 1 (Actuel) ✅
- ✅ Système d'authentification
- ✅ Gestion produits et stocks
- ✅ Blog et annuaire
- ✅ Messagerie temps réel
- ✅ Rendez-vous vidéo

### Phase 2 (Prochaine)
- [ ] Paiement en ligne (Stripe)
- [ ] Notifications push
- [ ] Export PDF des commandes
- [ ] Statistiques avancées
- [ ] Application mobile

### Phase 3 (Future)
- [ ] IA Assistant client
- [ ] Système de fidélité
- [ ] Programme de parrainage
- [ ] Multi-pharmacies

---

**Développé avec ❤️ pour la Pharmacie Nouvelle d'Ivry**
