# 🚀 Guide de Démarrage Rapide - Pharmacie Nouvelle d'Ivry

## ⚡ Installation Rapide (5 minutes)

### 1. Installer les dépendances
```bash
npm install
```

### 2. Vérifier la configuration Supabase

Le fichier `.env` est déjà configuré avec :
```env
VITE_SUPABASE_URL=https://vwilwzlxvwocwnbboprf.supabase.co
VITE_SUPABASE_ANON_KEY=<clé-configurée>
```

✅ La base de données Supabase est déjà créée avec toutes les tables !

### 3. Lancer l'application
```bash
npm run dev
```

🎉 Votre application est accessible sur : `http://localhost:5173`

## 👤 Créer Votre Premier Utilisateur Admin

### Option 1 : Via l'Interface Web

1. Ouvrir `http://localhost:5173/inscription`
2. Remplir le formulaire d'inscription :
   - Prénom : Admin
   - Nom : Pharmacie
   - Email : admin@pharmacie.fr
   - Mot de passe : (votre choix)
3. Cliquer sur "S'inscrire"

### Option 2 : Via SQL (Supabase Dashboard)

```sql
-- 1. Se connecter à Supabase Dashboard
-- 2. Aller dans SQL Editor
-- 3. Exécuter ce script

-- Créer un utilisateur admin
INSERT INTO auth.users (
  instance_id,
  id,
  aud,
  role,
  email,
  encrypted_password,
  email_confirmed_at,
  created_at,
  updated_at,
  raw_app_meta_data,
  raw_user_meta_data,
  is_super_admin,
  confirmation_token,
  recovery_token
) VALUES (
  '00000000-0000-0000-0000-000000000000',
  gen_random_uuid(),
  'authenticated',
  'authenticated',
  'admin@pharmacie.fr',
  crypt('VotreMotDePasse', gen_salt('bf')),
  now(),
  now(),
  now(),
  '{"provider":"email","providers":["email"]}',
  '{}',
  false,
  '',
  ''
) RETURNING id;

-- Créer le profil admin (remplacer <USER_ID> par l'ID retourné ci-dessus)
INSERT INTO profiles (
  id,
  role,
  nom,
  prenom,
  active
) VALUES (
  '<USER_ID>',
  'admin',
  'Pharmacie',
  'Admin',
  true
);
```

### Option 3 : Modifier un Utilisateur Existant

Si vous avez déjà créé un compte, vous pouvez le passer en admin :

```sql
UPDATE profiles
SET role = 'admin'
WHERE id = (
  SELECT id FROM auth.users
  WHERE email = 'votre-email@example.com'
);
```

## 📋 Checklist de Premier Lancement

### ✅ Étape 1 : Connexion Admin
- [ ] Se connecter avec le compte admin
- [ ] Vérifier l'accès au dashboard
- [ ] Explorer les différentes sections

### ✅ Étape 2 : Configuration Initiale

#### Créer des Catégories
```sql
-- Via SQL Editor dans Supabase
INSERT INTO categories (name, slug, description) VALUES
('Parapharmacie', 'parapharmacie', 'Produits de parapharmacie'),
('Compléments', 'complements', 'Compléments alimentaires'),
('Matériel Médical', 'materiel-medical', 'Matériel médical et orthopédie');
```

#### Ajouter des Produits de Test
```sql
INSERT INTO products (name, slug, description, price, stock_quantity, stock_alert_threshold, category_id, is_active) VALUES
('Doliprane 1000mg', 'doliprane-1000mg', 'Paracétamol pour douleurs et fièvre', 4.50, 150, 20,
  (SELECT id FROM categories WHERE slug = 'parapharmacie'), true),
('Vitamine C 500mg', 'vitamine-c-500mg', 'Complément alimentaire vitamine C', 12.90, 80, 15,
  (SELECT id FROM categories WHERE slug = 'complements'), true),
('Thermomètre Digital', 'thermometre-digital', 'Thermomètre médical digital', 8.90, 30, 5,
  (SELECT id FROM categories WHERE slug = 'materiel-medical'), true);
```

### ✅ Étape 3 : Créer l'Annuaire

Via l'interface Admin :
1. Aller dans **Annuaire**
2. Cliquer sur "Nouveau contact"
3. Ajouter des entrées pour :
   - **Fournisseurs** : Vos fournisseurs de produits
   - **Partenaires** : Laboratoires, médecins partenaires
   - **Clients** : Clients professionnels (maisons de retraite, etc.)

### ✅ Étape 4 : Créer des Collaborateurs

1. Aller dans **Utilisateurs**
2. Inviter des collaborateurs à s'inscrire via `/inscription`
3. Modifier leur rôle en "collaborateur" dans la section Utilisateurs

### ✅ Étape 5 : Publier un Premier Article

1. Aller dans **Blog**
2. Cliquer sur "Nouvel article"
3. Rédiger et publier

## 🎨 Test des Fonctionnalités

### Test en tant qu'Admin
```
✅ Créer un produit
✅ Ajouter une entrée de stock
✅ Créer une entrée annuaire
✅ Publier un article blog
✅ Modifier un rôle utilisateur
```

### Test en tant que Collaborateur
```
✅ Voir les produits
✅ Gérer le stock (entrée/sortie)
✅ Créer un brouillon blog
✅ Consulter l'annuaire
✅ Envoyer des messages
```

### Test en tant que Client
```
✅ Voir ses commandes
✅ Prendre un RDV
✅ Envoyer un message
✅ Modifier son profil
```

## 🔧 Commandes Utiles

```bash
# Développement
npm run dev

# Build production
npm run build

# Vérifier le build
npm run preview

# Lint
npm run lint

# Type check
npm run typecheck
```

## 📊 Vérifier que Tout Fonctionne

### Base de Données
1. Ouvrir Supabase Dashboard
2. Aller dans **Table Editor**
3. Vérifier que ces tables existent :
   - ✅ profiles
   - ✅ products
   - ✅ categories
   - ✅ stock_movements
   - ✅ blog_posts
   - ✅ annuaire
   - ✅ conversations
   - ✅ messages
   - ✅ appointments
   - ✅ orders

### Authentification
1. Aller dans **Authentication > Users**
2. Vérifier que votre utilisateur admin existe
3. Tester la connexion/déconnexion

### Storage (si utilisé)
1. Aller dans **Storage**
2. Créer les buckets nécessaires (si pas déjà fait) :
   - `products` - Images produits
   - `blog` - Images blog
   - `profiles` - Photos de profil

## 🚨 Problèmes Courants

### Erreur de Connexion Supabase
```
Error: Missing Supabase environment variables
```
**Solution** : Vérifier que le fichier `.env` contient bien les variables.

### Erreur RLS (Row Level Security)
```
Error: new row violates row-level security policy
```
**Solution** : Vérifier que l'utilisateur a le bon rôle dans la table `profiles`.

### Build Qui Échoue
```bash
# Nettoyer et réinstaller
rm -rf node_modules dist
npm install
npm run build
```

## 📱 URLs Importantes

```
Page d'accueil : http://localhost:5173/
Connexion      : http://localhost:5173/connexion
Inscription    : http://localhost:5173/inscription
Dashboard      : http://localhost:5173/dashboard
```

## 🎓 Prochaines Étapes

1. **Personnaliser le Design**
   - Modifier `src/styles/theme.ts`
   - Ajuster les couleurs selon votre charte

2. **Ajouter du Contenu**
   - Importer vos produits
   - Rédiger des articles
   - Configurer l'annuaire

3. **Configurer les Emails**
   - Dans Supabase Dashboard > Authentication > Email Templates
   - Personnaliser les emails de confirmation

4. **Déployer en Production**
   - Voir le guide de déploiement dans README.md

## 💡 Astuces

### Développement Rapide
```bash
# Terminal 1 : Backend/DB
# Supabase Dashboard ouvert

# Terminal 2 : Frontend
npm run dev

# Terminal 3 : Logs et tests
npm run lint
```

### Données de Test
Pour tester rapidement, utilisez ce script SQL :

```sql
-- Insérer des données de test
\i scripts/seed-data.sql
```

(Créer le fichier si nécessaire)

## ✅ Félicitations !

Votre plateforme Pharmacie Nouvelle d'Ivry est maintenant opérationnelle ! 🎉

Pour plus d'informations, consultez le [README.md](README.md) complet.

---

**Besoin d'aide ?** Contactez l'équipe de développement.
