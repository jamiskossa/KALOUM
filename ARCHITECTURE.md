# 🏗️ Architecture Technique - Pharmacie Nouvelle d'Ivry

## 📐 Vue d'Ensemble

Cette plateforme est construite selon une architecture moderne **client-serveur** avec:
- **Frontend** : React SPA (Single Page Application)
- **Backend** : Supabase (PostgreSQL + API REST + Real-time)
- **Authentification** : Supabase Auth
- **Storage** : Supabase Storage

## 🎯 Architecture en Couches

```
┌─────────────────────────────────────────────────┐
│           UTILISATEURS (3 RÔLES)                │
│     Admin  │  Collaborateur  │  Client          │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│         COUCHE PRÉSENTATION (React)             │
│  ┌───────────┐  ┌──────────┐  ┌──────────┐     │
│  │  Pages    │  │Components│  │ Contexts │     │
│  └───────────┘  └──────────┘  └──────────┘     │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│       COUCHE API/SERVICES (Supabase)            │
│  ┌──────────────────────────────────────┐       │
│  │     Supabase Client Library          │       │
│  └──────────────────────────────────────┘       │
└──────────────────┬──────────────────────────────┘
                   │
┌──────────────────▼──────────────────────────────┐
│      COUCHE DONNÉES (PostgreSQL + RLS)          │
│  ┌────────┐ ┌─────────┐ ┌──────────┐          │
│  │Tables  │ │Policies │ │Functions │          │
│  └────────┘ └─────────┘ └──────────┘          │
└─────────────────────────────────────────────────┘
```

## 📂 Structure du Projet

```
pharmacie-nouvelle-ivry/
├── public/                      # Assets statiques
├── src/
│   ├── components/             # Composants réutilisables
│   │   └── layout/            # Composants de layout
│   │       ├── DashboardLayout.tsx
│   │       └── Sidebar.tsx
│   │
│   ├── contexts/              # Contextes React
│   │   └── AuthContext.tsx   # Gestion auth globale
│   │
│   ├── lib/                   # Librairies et utils
│   │   └── supabase.ts       # Client Supabase
│   │
│   ├── pages/                # Pages de l'application
│   │   ├── Home.tsx          # Page d'accueil publique
│   │   ├── Login.tsx         # Connexion
│   │   ├── Register.tsx      # Inscription
│   │   ├── Dashboard.tsx     # Tableau de bord
│   │   ├── Products.tsx      # Gestion produits
│   │   ├── Stock.tsx         # Gestion stock
│   │   ├── Orders.tsx        # Gestion commandes
│   │   ├── Blog.tsx          # Gestion blog
│   │   ├── Annuaire.tsx      # Annuaire
│   │   ├── Messagerie.tsx    # Chat temps réel
│   │   ├── Appointments.tsx  # RDV vidéo
│   │   ├── Users.tsx         # Gestion utilisateurs
│   │   └── Settings.tsx      # Paramètres
│   │
│   ├── styles/               # Styles et thème
│   │   └── theme.ts         # Design system
│   │
│   ├── App.tsx              # Composant racine + routes
│   ├── main.tsx             # Point d'entrée
│   └── index.css            # Styles globaux
│
├── seed-data.sql            # Données de test
├── README.md                # Documentation principale
├── QUICKSTART.md            # Guide démarrage rapide
├── ARCHITECTURE.md          # Ce fichier
└── package.json             # Dépendances

```

## 🗄️ Modèle de Données

### Schéma de Base de Données

```sql
┌──────────────────┐
│  auth.users      │  (Supabase Auth)
└────────┬─────────┘
         │
         │ 1:1
         ▼
┌──────────────────┐
│  profiles        │  ← Informations utilisateur + rôle
│  - id (PK)       │
│  - role          │  admin | collaborateur | client
│  - nom/prenom    │
│  - telephone     │
│  - adresse       │
│  - photo_url     │
│  - active        │
└──────────────────┘

┌──────────────────┐
│  categories      │
│  - id (PK)       │
│  - name          │
│  - slug (unique) │
│  - parent_id     │
└────────┬─────────┘
         │
         │ 1:N
         ▼
┌──────────────────┐
│  products        │
│  - id (PK)       │
│  - name          │
│  - slug (unique) │
│  - price         │
│  - stock_qty     │
│  - category_id   │
│  - is_active     │
│  - seo_*         │
└────────┬─────────┘
         │
         │ 1:N
         ▼
┌──────────────────┐
│ stock_movements  │
│  - id (PK)       │
│  - product_id    │
│  - type          │  entry | exit
│  - quantity      │
│  - performed_by  │
│  - created_at    │
└──────────────────┘

┌──────────────────┐
│  blog_posts      │
│  - id (PK)       │
│  - title         │
│  - slug (unique) │
│  - content       │
│  - author_id     │
│  - status        │  draft | published
│  - publish_date  │
└──────────────────┘

┌──────────────────┐
│  annuaire        │
│  - id (PK)       │
│  - type          │  fournisseur | partenaire | client
│  - nom           │
│  - telephone     │
│  - email         │
│  - created_by    │
└──────────────────┘

┌──────────────────┐
│  conversations   │
│  - id (PK)       │
│  - participants[]│
│  - last_message  │
└────────┬─────────┘
         │
         │ 1:N
         ▼
┌──────────────────┐
│  messages        │
│  - id (PK)       │
│  - conversation  │
│  - sender_id     │
│  - message       │
│  - read          │
│  - created_at    │
└──────────────────┘

┌──────────────────┐
│  appointments    │
│  - id (PK)       │
│  - client_id     │
│  - assigned_to   │
│  - date          │
│  - status        │
│  - meet_link     │
└──────────────────┘

┌──────────────────┐
│  orders          │
│  - id (PK)       │
│  - client_id     │
│  - items (jsonb) │
│  - total_amount  │
│  - status        │
└──────────────────┘
```

## 🔒 Sécurité (Row Level Security)

### Politiques RLS par Table

#### **profiles**
```sql
-- Lecture : soi-même ou admin
SELECT: auth.uid() = id OR role_is_admin()

-- Modification : soi-même uniquement
UPDATE: auth.uid() = id
```

#### **products**
```sql
-- Lecture : tout le monde
SELECT: true

-- Modification : admin ou collaborateur
INSERT/UPDATE: role_is_staff()

-- Suppression : admin uniquement
DELETE: role_is_admin()
```

#### **stock_movements**
```sql
-- Lecture : staff uniquement
SELECT: role_is_staff()

-- Création : staff uniquement
INSERT: role_is_staff()
```

#### **blog_posts**
```sql
-- Lecture : publié pour tous, brouillon pour staff
SELECT: status = 'published' OR role_is_staff()

-- Création : staff
INSERT: role_is_staff()

-- Modification : auteur ou admin
UPDATE: author_id = auth.uid() OR role_is_admin()

-- Suppression : admin uniquement
DELETE: role_is_admin()
```

#### **annuaire**
```sql
-- Lecture : staff uniquement
SELECT: role_is_staff()

-- Gestion complète : admin uniquement
ALL: role_is_admin()
```

#### **conversations & messages**
```sql
-- Accès : participants uniquement
SELECT: auth.uid() IN participants

-- Création : participants
INSERT: auth.uid() IN participants
```

#### **appointments**
```sql
-- Lecture : client (ses RDV) ou staff (tous)
SELECT: client_id = auth.uid() OR role_is_staff()

-- Création : clients
INSERT: client_id = auth.uid()

-- Gestion : staff
UPDATE/DELETE: role_is_staff()
```

#### **orders**
```sql
-- Lecture : client (ses commandes) ou staff (toutes)
SELECT: client_id = auth.uid() OR role_is_staff()

-- Création : client
INSERT: client_id = auth.uid()

-- Gestion : staff
UPDATE: role_is_staff()
```

## 🔄 Flux de Données

### 1. Authentification

```
Client ──register──> Supabase Auth
                     │
                     ├─> Création auth.users
                     └─> Création profiles
                           │
                           └─> Retour token JWT
```

### 2. Chargement Dashboard

```
User Login ──token──> App
                      │
                      ├─> useAuth()
                      │   └─> Charge profile
                      │
                      ├─> RLS vérifie rôle
                      │
                      └─> Affiche Dashboard adapté
```

### 3. Gestion Stock (Exemple)

```
Collaborateur ──mouvement stock──> API Supabase
                                    │
                                    ├─> Vérifie RLS (staff?)
                                    │
                                    ├─> Insert stock_movements
                                    │
                                    ├─> Update products.stock_qty
                                    │
                                    └─> Real-time update
                                        └─> Tous les utilisateurs connectés
```

### 4. Messagerie Temps Réel

```
User A ──message──> Supabase
                    │
                    ├─> Insert messages
                    │
                    ├─> Update conversations
                    │
                    └─> Broadcast via WebSocket
                        │
                        └──> User B reçoit en temps réel
```

## ⚡ Performance & Optimisations

### Indexes Créés

```sql
-- Recherche rapide
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_active ON products(is_active);

-- Performance stock
CREATE INDEX idx_stock_movements_product ON stock_movements(product_id);
CREATE INDEX idx_stock_movements_date ON stock_movements(created_at);

-- Blog
CREATE INDEX idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX idx_blog_posts_status ON blog_posts(status);
CREATE INDEX idx_blog_posts_author ON blog_posts(author_id);

-- Messagerie
CREATE INDEX idx_messages_conversation ON messages(conversation_id);
CREATE INDEX idx_messages_created ON messages(created_at);

-- Rendez-vous
CREATE INDEX idx_appointments_client ON appointments(client_id);
CREATE INDEX idx_appointments_assigned ON appointments(assigned_to);
CREATE INDEX idx_appointments_date ON appointments(date);
```

### Stratégies de Cache

1. **React Query / SWR** (à implémenter)
   - Cache côté client
   - Revalidation automatique

2. **Supabase Real-time**
   - Mise à jour instantanée
   - Pas besoin de polling

3. **Images optimisées**
   - Compression automatique
   - Lazy loading

## 🚀 Déploiement

### Variables d'Environnement

```env
# Production
VITE_SUPABASE_URL=https://votre-projet.supabase.co
VITE_SUPABASE_ANON_KEY=votre-clé-anon

# Développement
VITE_SUPABASE_URL=https://projet-dev.supabase.co
VITE_SUPABASE_ANON_KEY=clé-dev
```

### Build Production

```bash
npm run build
# → Génère /dist avec assets optimisés
```

### Hébergement Recommandé

**Vercel** (Frontend)
```bash
vercel --prod
```

**Supabase** (Backend)
- Déjà hébergé
- Scaling automatique
- Backup quotidien

## 📊 Monitoring

### Métriques Importantes

1. **Performance**
   - Temps de chargement initial
   - Time to Interactive (TTI)
   - First Contentful Paint (FCP)

2. **Utilisation**
   - Nombre d'utilisateurs actifs
   - Pages les plus visitées
   - Taux de conversion

3. **Erreurs**
   - Erreurs JavaScript
   - Erreurs API
   - Échecs d'authentification

### Outils Recommandés

- **Sentry** : Tracking d'erreurs
- **Google Analytics** : Analytics web
- **Supabase Dashboard** : Métriques DB

## 🔮 Évolutions Futures

### Phase 2 - Court Terme
- [ ] Paiement en ligne (Stripe)
- [ ] Notifications push
- [ ] Export PDF commandes
- [ ] Statistiques avancées

### Phase 3 - Moyen Terme
- [ ] Application mobile (React Native)
- [ ] IA Assistant chatbot
- [ ] Programme fidélité
- [ ] Gestion multi-pharmacies

### Phase 4 - Long Terme
- [ ] Blockchain traçabilité
- [ ] Télémédecine intégrée
- [ ] IA prédiction stocks
- [ ] Marketplace partenaires

## 🛠️ Technologies Détaillées

### Frontend Stack

| Technologie | Version | Usage |
|------------|---------|-------|
| React | 18.3 | UI Framework |
| TypeScript | 5.5 | Type Safety |
| Vite | 5.4 | Build Tool |
| Tailwind CSS | 3.4 | Styling |
| React Router | 7.13 | Routing |
| Lucide React | 0.344 | Icons |

### Backend Stack

| Service | Usage |
|---------|-------|
| Supabase Auth | Authentification |
| Supabase DB | PostgreSQL database |
| Supabase Storage | Fichiers/images |
| Supabase Realtime | WebSocket temps réel |

## 📖 Ressources

- [Documentation React](https://react.dev)
- [Documentation Supabase](https://supabase.com/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)

---

**Maintenu par l'équipe de développement Pharmacie Nouvelle d'Ivry**
