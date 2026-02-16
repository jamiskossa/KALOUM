import { Link } from 'react-router-dom';
import { Pill, Heart, Sparkles, Baby, Leaf, Dumbbell } from 'lucide-react';
import PublicHeader from '../components/layout/PublicHeader';
import PublicFooter from '../components/layout/PublicFooter';

export function Home() {
  const categories = [
    {
      icon: Pill,
      title: 'Médicaments',
      description: 'Découvrez notre large gamme de médicaments sans ordonnance pour traiter vos maux quotidiens : douleurs, fièvre, rhume, troubles digestifs et bien plus encore. Nos pharmaciens sont à votre disposition pour vous conseiller sur le meilleur traitement adapté à vos besoins.',
      link: '/shop?cat=medicaments',
    },
    {
      icon: Heart,
      title: 'Santé & Bien-être',
      description: 'Prenez soin de votre santé au quotidien avec notre sélection de produits dédiés à votre bien-être : compléments alimentaires, vitamines, minéraux, probiotiques et solutions pour améliorer votre vitalité, votre sommeil et votre équilibre général.',
      link: '/shop?cat=sante',
    },
    {
      icon: Sparkles,
      title: 'Beauté & Hygiène',
      description: 'Offrez-vous une routine beauté et hygiène de qualité pharmaceutique. Des soins du visage aux produits capillaires, en passant par les déodorants et les gels douche, nous sélectionnons pour vous des marques reconnues et efficaces pour toute la famille.',
      link: '/shop?cat=beaute',
    },
    {
      icon: Baby,
      title: 'Bébé & Enfant',
      description: 'Tout pour le bien-être de vos petits trésors : laits infantiles, couches, soins corporels hypoallergéniques, produits pour les poussées dentaires, et accessoires essentiels. Des produits doux et sûrs, testés dermatologiquement pour respecter la peau délicate des bébés.',
      link: '/shop?cat=bebe',
    },
    {
      icon: Leaf,
      title: 'Médecines Naturelles',
      description: 'Explorez les bienfaits de la nature avec notre gamme de médecines douces : phytothérapie, aromathérapie, homéopathie, fleurs de Bach et tisanes médicinales. Des solutions naturelles et respectueuses pour accompagner votre santé en toute sérénité.',
      link: '/shop?cat=naturel',
    },
    {
      icon: Dumbbell,
      title: 'Nutrition & Sport',
      description: 'Optimisez vos performances et votre récupération avec notre sélection spécialisée : protéines, acides aminés, barres énergétiques, boissons isotoniques et compléments pour sportifs. Que vous soyez amateur ou athlète confirmé, trouvez les produits adaptés à vos objectifs.',
      link: '/shop?cat=sport',
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      <section className="relative overflow-hidden bg-gradient-soft animate-shimmer bg-[length:200%_auto]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <div className="bg-white shadow-float overflow-hidden animate-fade-scale">
            <img
              src="/images/hero.png"
              alt="Pharmacie Nouvelle d'Ivry - Votre santé, notre priorité"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="mt-8 text-center animate-slide-in">
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop"
                className="inline-block bg-gradient-nature text-white py-4 px-10 font-semibold shadow-glow-green hover:shadow-hover-intense hover:scale-105 hover:-translate-y-2 transition-all duration-500 rounded-full"
              >
                Découvrir la boutique
              </Link>
              <Link
                to="/contact"
                className="inline-block border-2 border-pharma-lime bg-gradient-to-r from-transparent via-pharma-green-lighter/30 to-transparent text-pharma-green-darker font-semibold py-4 px-10 hover:bg-gradient-fresh hover:border-pharma-emerald hover:text-white hover:shadow-hover-soft hover:-translate-y-2 transition-all duration-500 rounded-full"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-pharma-dark animate-slide-in">Nos Catégories Phares</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((category, idx) => {
              const Icon = category.icon;
              return (
                <Link
                  key={idx}
                  to={category.link}
                  className="bg-white overflow-hidden shadow-lg hover:shadow-hover-intense hover:-translate-y-3 transition-all duration-500 group animate-fade-scale"
                  style={{ animationDelay: `${idx * 100}ms` }}
                >
                  <div className="h-[400px] bg-gradient-nature flex items-center justify-center group-hover:bg-gradient-emerald transition-all duration-500">
                    <Icon className="w-[400px] h-[400px] text-white group-hover:scale-110 group-hover:rotate-6 transition-all duration-700" strokeWidth={0.5} />
                  </div>
                  <div className="p-8">
                    <h3 className="text-2xl font-bold text-pharma-dark group-hover:text-pharma-lime transition-colors duration-300 mb-4">{category.title}</h3>
                    <p className="text-pharma-gray leading-relaxed text-base">{category.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-gradient-nature text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/10 to-transparent animate-shine bg-[length:200%_auto]" />
        <div className="absolute inset-0 opacity-20 animate-morph bg-gradient-fresh" />
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 drop-shadow-lg animate-pulse-slow">Promotions du Moment</h2>
          <p className="text-xl md:text-2xl mb-8 font-semibold animate-float">-20% sur les compléments alimentaires !</p>
          <Link
            to="/shop?promo=1"
            className="inline-block bg-white text-pharma-green-darker py-4 px-10 font-semibold hover:bg-gradient-fresh hover:text-white hover:scale-110 hover:shadow-hover-intense transition-all duration-500 shadow-glow-lime rounded-full"
          >
            Voir les offres
          </Link>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-pharma-dark">Une pharmacie à votre écoute</h2>
              <p className="text-pharma-gray mb-6 text-lg">
                Depuis plus de 10 ans, la Pharmacie Nouvelle d'Ivry vous accompagne dans votre
                parcours de santé avec des conseils personnalisés et une large gamme de produits.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start group">
                  <span className="inline-block w-3 h-3 bg-gradient-nature mt-1.5 mr-3 flex-shrink-0 transition-transform duration-300 group-hover:scale-150"></span>
                  <span className="text-pharma-gray">Pharmaciens diplômés et à votre écoute</span>
                </li>
                <li className="flex items-start group">
                  <span className="inline-block w-3 h-3 bg-gradient-nature mt-1.5 mr-3 flex-shrink-0 transition-transform duration-300 group-hover:scale-150"></span>
                  <span className="text-pharma-gray">Click & Collect disponible</span>
                </li>
                <li className="flex items-start group">
                  <span className="inline-block w-3 h-3 bg-gradient-nature mt-1.5 mr-3 flex-shrink-0 transition-transform duration-300 group-hover:scale-150"></span>
                  <span className="text-pharma-gray">Livraison rapide en Île-de-France</span>
                </li>
                <li className="flex items-start group">
                  <span className="inline-block w-3 h-3 bg-gradient-nature mt-1.5 mr-3 flex-shrink-0 transition-transform duration-300 group-hover:scale-150"></span>
                  <span className="text-pharma-gray">Paiement 100% sécurisé</span>
                </li>
              </ul>
            </div>
            <div className="bg-gradient-emerald p-12 text-white text-center shadow-glow-green hover:shadow-float hover:-translate-y-4 transition-all duration-500 animate-fade-scale">
              <Heart className="w-24 h-24 mx-auto mb-6 opacity-90 animate-float" />
              <p className="text-2xl md:text-3xl font-bold">Votre santé, notre engagement</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-soft">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white p-8 md:p-12 text-center shadow-xl hover:shadow-float transition-all duration-500 animate-fade-scale">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-pharma-dark animate-pulse-slow">Besoin d'un conseil ?</h2>
            <p className="text-pharma-gray mb-8 text-lg">
              Notre équipe de pharmaciens est disponible pour répondre à toutes vos questions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+33146723176"
                className="bg-gradient-nature text-white py-4 px-10 font-semibold shadow-glow-lime hover:shadow-hover-intense hover:scale-110 hover:-translate-y-2 transition-all duration-500 rounded-full"
              >
                Nous appeler
              </a>
              <Link
                to="/contact"
                className="border-2 border-pharma-lime text-pharma-green-darker font-medium py-4 px-10 bg-gradient-to-r from-transparent via-pharma-green-lighter/30 to-transparent bg-[length:200%_auto] hover:animate-shimmer hover:bg-gradient-fresh hover:text-white hover:border-pharma-emerald hover:shadow-hover-soft hover:-translate-y-2 transition-all duration-500 rounded-full"
              >
                Nous contacter
              </Link>
            </div>
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
