-- ================================================================
-- SEED DATA - Pharmacie Nouvelle d'Ivry
-- Script pour insérer des données de test
-- ================================================================

-- ================================================================
-- 1. CATÉGORIES DE PRODUITS
-- ================================================================
INSERT INTO categories (name, slug, description) VALUES
('Parapharmacie', 'parapharmacie', 'Produits de beauté, hygiène et bien-être'),
('Compléments Alimentaires', 'complements-alimentaires', 'Vitamines, minéraux et compléments nutritionnels'),
('Matériel Médical', 'materiel-medical', 'Matériel médical et orthopédique'),
('Bébé et Maman', 'bebe-et-maman', 'Produits pour bébés et futures mamans'),
('Homéopathie', 'homeopathie', 'Produits homéopathiques'),
('Phytothérapie', 'phytotherapie', 'Plantes et extraits naturels')
ON CONFLICT (slug) DO NOTHING;

-- ================================================================
-- 2. PRODUITS DE TEST
-- ================================================================
INSERT INTO products (name, slug, description, short_description, price, stock_quantity, stock_alert_threshold, category_id, is_active, seo_title, seo_description) VALUES
-- Parapharmacie
(
  'Crème Hydratante Visage Bio',
  'creme-hydratante-visage-bio',
  'Crème hydratante pour le visage aux ingrédients biologiques. Convient à tous les types de peaux. Sans parabènes.',
  'Hydratation intense 24h',
  15.90,
  45,
  10,
  (SELECT id FROM categories WHERE slug = 'parapharmacie' LIMIT 1),
  true,
  'Crème Hydratante Bio - Pharmacie Nouvelle Ivry',
  'Crème hydratante visage bio, naturelle et efficace. Disponible à la Pharmacie Nouvelle d''Ivry.'
),
(
  'Shampoing Doux Cheveux Normaux',
  'shampoing-doux-cheveux-normaux',
  'Shampoing doux pour un usage quotidien. Formule sans sulfates pour respecter le cuir chevelu.',
  'Usage quotidien, sans sulfates',
  8.50,
  60,
  15,
  (SELECT id FROM categories WHERE slug = 'parapharmacie' LIMIT 1),
  true,
  'Shampoing Doux - Cheveux Normaux',
  'Shampoing doux sans sulfates pour cheveux normaux.'
),
(
  'Dentifrice Blancheur Active',
  'dentifrice-blancheur-active',
  'Dentifrice pour des dents plus blanches. Action anti-tartre et protection de l''émail.',
  'Blancheur et protection',
  6.90,
  80,
  20,
  (SELECT id FROM categories WHERE slug = 'parapharmacie' LIMIT 1),
  true,
  'Dentifrice Blancheur - Pharmacie Ivry',
  'Dentifrice blancheur active avec protection de l''émail.'
),

-- Compléments Alimentaires
(
  'Vitamine D3 1000 UI',
  'vitamine-d3-1000-ui',
  'Complément alimentaire en vitamine D3. Contribue au maintien d''une ossature normale. 60 gélules.',
  'Ossature et immunité',
  12.50,
  100,
  25,
  (SELECT id FROM categories WHERE slug = 'complements-alimentaires' LIMIT 1),
  true,
  'Vitamine D3 1000 UI - 60 gélules',
  'Vitamine D3 pour renforcer votre système immunitaire et ossature.'
),
(
  'Magnésium Marin + B6',
  'magnesium-marin-b6',
  'Magnésium d''origine marine associé à la vitamine B6. Réduit la fatigue. 90 comprimés.',
  'Anti-fatigue naturel',
  14.90,
  75,
  20,
  (SELECT id FROM categories WHERE slug = 'complements-alimentaires' LIMIT 1),
  true,
  'Magnésium Marin + B6 - Anti-fatigue',
  'Magnésium marin et vitamine B6 pour lutter contre la fatigue.'
),
(
  'Oméga 3 Huile de Poisson',
  'omega-3-huile-poisson',
  'Complément riche en EPA et DHA. Contribue au fonctionnement normal du cœur. 120 capsules.',
  'Santé cardiovasculaire',
  19.90,
  50,
  15,
  (SELECT id FROM categories WHERE slug = 'complements-alimentaires' LIMIT 1),
  true,
  'Oméga 3 - Huile de Poisson Pure',
  'Oméga 3 EPA et DHA pour la santé cardiovasculaire.'
),

-- Matériel Médical
(
  'Thermomètre Digital Sans Contact',
  'thermometre-digital-sans-contact',
  'Thermomètre infrarouge sans contact. Mesure en 1 seconde. Écran LCD rétroéclairé.',
  'Mesure en 1 seconde',
  29.90,
  25,
  5,
  (SELECT id FROM categories WHERE slug = 'materiel-medical' LIMIT 1),
  true,
  'Thermomètre Digital Sans Contact',
  'Thermomètre infrarouge sans contact, rapide et précis.'
),
(
  'Tensiomètre Bras Automatique',
  'tensiometre-bras-automatique',
  'Tensiomètre automatique pour mesure au bras. Détection d''arythmie. Mémoire 2x120 mesures.',
  'Détection arythmie',
  45.00,
  20,
  5,
  (SELECT id FROM categories WHERE slug = 'materiel-medical' LIMIT 1),
  true,
  'Tensiomètre Automatique - Bras',
  'Tensiomètre automatique avec détection d''arythmie.'
),
(
  'Pansements Assortis 20 unités',
  'pansements-assortis-20-unites',
  'Boîte de 20 pansements assortis. Résistants à l''eau. Hypoallergéniques.',
  'Résistants à l''eau',
  4.50,
  150,
  30,
  (SELECT id FROM categories WHERE slug = 'materiel-medical' LIMIT 1),
  true,
  'Pansements Assortis - Boîte de 20',
  'Pansements résistants à l''eau, hypoallergéniques.'
),

-- Bébé et Maman
(
  'Couches Taille 4 (7-18 kg)',
  'couches-taille-4-7-18-kg',
  'Paquet de 44 couches ultra-absorbantes. Testées dermatologiquement. Sans parfum.',
  'Ultra-absorbantes',
  22.90,
  35,
  10,
  (SELECT id FROM categories WHERE slug = 'bebe-et-maman' LIMIT 1),
  true,
  'Couches Bébé Taille 4 - 7-18kg',
  'Couches ultra-absorbantes et douces pour bébé.'
),
(
  'Lait Infantile 1er Âge',
  'lait-infantile-1er-age',
  'Lait en poudre pour nourrissons de 0 à 6 mois. Boîte de 900g. Formule enrichie en fer.',
  'De 0 à 6 mois',
  18.50,
  40,
  10,
  (SELECT id FROM categories WHERE slug = 'bebe-et-maman' LIMIT 1),
  true,
  'Lait Infantile 1er Âge - 0-6 mois',
  'Lait infantile 1er âge enrichi en fer pour nourrissons.'
),

-- Homéopathie
(
  'Arnica Montana 9CH',
  'arnica-montana-9ch',
  'Tube granules homéopathiques. Traditionnellement utilisé pour les traumatismes.',
  'Traumatismes et coups',
  3.50,
  120,
  30,
  (SELECT id FROM categories WHERE slug = 'homeopathie' LIMIT 1),
  true,
  'Arnica Montana 9CH - Homéopathie',
  'Arnica Montana 9CH en granules homéopathiques.'
),

-- Phytothérapie
(
  'Gélules Aubépine Bio',
  'gelules-aubepine-bio',
  'Complément alimentaire à base d''aubépine bio. Favorise la détente. 60 gélules.',
  'Détente et bien-être',
  11.90,
  55,
  15,
  (SELECT id FROM categories WHERE slug = 'phytotherapie' LIMIT 1),
  true,
  'Gélules Aubépine Bio - Détente',
  'Aubépine bio en gélules pour la détente et le bien-être.'
)
ON CONFLICT (slug) DO NOTHING;

-- ================================================================
-- 3. ANNUAIRE - FOURNISSEURS
-- ================================================================
INSERT INTO annuaire (type, nom, description, telephone, email, adresse, contact_person, created_by) VALUES
(
  'fournisseur',
  'Laboratoires Biotech France',
  'Fournisseur principal de compléments alimentaires et produits bio',
  '01 45 67 89 01',
  'commercial@biotech-france.fr',
  '45 Avenue des Sciences, 75013 Paris',
  'Marie Dupont',
  (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1)
),
(
  'fournisseur',
  'PharmaDirect Distribution',
  'Grossiste en médicaments et dispositifs médicaux',
  '01 56 78 90 12',
  'contact@pharmadirect.fr',
  '12 Rue de la Santé, 94200 Ivry-sur-Seine',
  'Jean Martin',
  (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1)
),
(
  'fournisseur',
  'NaturaBio Laboratoire',
  'Spécialiste en phytothérapie et homéopathie',
  '01 67 89 01 23',
  'info@naturabio.fr',
  '78 Boulevard Naturel, 69003 Lyon',
  'Sophie Bernard',
  (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1)
);

-- ================================================================
-- 4. ANNUAIRE - PARTENAIRES
-- ================================================================
INSERT INTO annuaire (type, nom, description, telephone, email, adresse, contact_person, created_by) VALUES
(
  'partenaire',
  'Cabinet Dr. Lefebvre',
  'Médecin généraliste - Prescriptions régulières',
  '01 78 90 12 34',
  'cabinet.lefebvre@gmail.com',
  '23 Avenue de la République, 94200 Ivry-sur-Seine',
  'Dr. Pierre Lefebvre',
  (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1)
),
(
  'partenaire',
  'Maison de Retraite Les Jardins',
  'Établissement partenaire pour livraisons régulières',
  '01 89 01 23 45',
  'direction@jardins-ivry.fr',
  '56 Rue des Seniors, 94200 Ivry-sur-Seine',
  'Mme Claire Dubois',
  (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1)
),
(
  'partenaire',
  'Centre Médical Saint-Antoine',
  'Centre de soins - Partenariat médical',
  '01 90 12 34 56',
  'accueil@cm-stantoine.fr',
  '10 Place Saint-Antoine, 94200 Ivry-sur-Seine',
  'Dr. Anne Richard',
  (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1)
);

-- ================================================================
-- 5. ARTICLES DE BLOG
-- ================================================================
INSERT INTO blog_posts (title, slug, description, content, author_id, author_name, status, publish_date, seo_title, seo_description) VALUES
(
  'Les Bienfaits de la Vitamine D en Hiver',
  'bienfaits-vitamine-d-hiver',
  'Découvrez pourquoi la vitamine D est essentielle pendant la saison hivernale',
  'La vitamine D, souvent appelée "vitamine du soleil", joue un rôle crucial dans notre santé, particulièrement en hiver lorsque l''exposition au soleil est réduite.

## Pourquoi la Vitamine D est-elle importante ?

La vitamine D contribue à :
- Le maintien d''une ossature normale
- Le fonctionnement normal du système immunitaire
- L''absorption normale du calcium et du phosphore

## En Hiver, les Carences sont Fréquentes

Pendant les mois d''hiver, notre exposition au soleil diminue considérablement. Or, 80% de notre vitamine D provient du soleil ! C''est pourquoi une supplémentation peut être bénéfique.

## Nos Recommandations

Consultez votre pharmacien ou médecin pour évaluer vos besoins. Une supplémentation de 1000 à 2000 UI par jour est généralement recommandée pour les adultes.

Venez nous voir à la Pharmacie Nouvelle d''Ivry pour des conseils personnalisés !',
  (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1),
  'Pharmacie Nouvelle d''Ivry',
  'published',
  now(),
  'Vitamine D en Hiver - Guide Complet',
  'Tout savoir sur la vitamine D en hiver : bienfaits, dosage et conseils de votre pharmacien.'
),
(
  'Comment Bien Hydrater sa Peau en Hiver',
  'hydrater-peau-hiver',
  'Guide complet pour prendre soin de votre peau pendant l''hiver',
  'L''hiver met notre peau à rude épreuve. Entre le froid, le vent et le chauffage intérieur, elle a tendance à se dessécher rapidement.

## Les Signes d''une Peau Déshydratée

- Tiraillements
- Rougeurs
- Desquamation
- Sensations d''inconfort

## Nos Conseils d''Experts

### 1. Hydratation Quotidienne
Appliquez une crème hydratante matin et soir. Privilégiez les formules riches en agents hydratants naturels.

### 2. Nettoyage Doux
Évitez les savons agressifs qui éliminent le film hydrolipidique protecteur de la peau.

### 3. Protection
N''oubliez pas de protéger vos lèvres avec un baume réparateur et vos mains avec une crème spécifique.

## Notre Sélection

Découvrez notre gamme de soins hydratants adaptés à tous les types de peaux en pharmacie.',
  (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1),
  'Pharmacie Nouvelle d''Ivry',
  'published',
  now() - INTERVAL '7 days',
  'Hydrater sa Peau en Hiver - Conseils Pharmacien',
  'Conseils d''experts pour hydrater et protéger votre peau pendant l''hiver.'
),
(
  'Renforcer son Immunité Naturellement',
  'renforcer-immunite-naturellement',
  'Des solutions naturelles pour booster votre système immunitaire',
  'Un système immunitaire fort est votre meilleure défense contre les infections. Voici nos conseils pour le renforcer naturellement.

## Les Fondamentaux

### Alimentation Équilibrée
Privilégiez les fruits et légumes riches en vitamines C et D, zinc et antioxydants.

### Sommeil de Qualité
Dormez 7-8 heures par nuit pour permettre à votre corps de se régénérer.

### Activité Physique
L''exercice modéré régulier stimule le système immunitaire.

## Compléments Alimentaires Utiles

- Vitamine C : Antioxydant puissant
- Vitamine D : Soutien immunitaire
- Zinc : Essentiel au bon fonctionnement immunitaire
- Probiotiques : Santé intestinale et immunité

## Phytothérapie

L''échinacée, le ginseng et le sureau sont reconnus pour leurs propriétés immunostimulantes.

Venez découvrir notre gamme de produits naturels pour renforcer votre immunité !',
  (SELECT id FROM profiles WHERE role = 'admin' LIMIT 1),
  'Pharmacie Nouvelle d''Ivry',
  'draft',
  null,
  'Renforcer son Immunité - Solutions Naturelles',
  'Guide complet pour renforcer votre système immunitaire naturellement.'
);

-- ================================================================
-- RÉSUMÉ DES DONNÉES INSÉRÉES
-- ================================================================
-- ✅ 6 Catégories de produits
-- ✅ 13 Produits de test
-- ✅ 3 Fournisseurs
-- ✅ 3 Partenaires
-- ✅ 3 Articles de blog (2 publiés, 1 brouillon)
-- ================================================================

-- Afficher un résumé
SELECT 'Données de test insérées avec succès !' as message;
SELECT COUNT(*) as total_categories FROM categories;
SELECT COUNT(*) as total_products FROM products;
SELECT COUNT(*) as total_annuaire FROM annuaire;
SELECT COUNT(*) as total_blog_posts FROM blog_posts;
