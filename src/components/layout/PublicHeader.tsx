import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export default function PublicHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount] = useState(0);
  const { user } = useAuth();

  const menuItems = [
    { label: 'Médicaments', href: '/shop', hasDropdown: true },
    { label: 'Santé', short: 'Santé', href: '/shop?cat=sante' },
    { label: 'Beauté', short: 'Beauté', href: '/shop?cat=beaute' },
    { label: 'Bébé & Enfant', short: 'Bébé', href: '/shop?cat=bebe' },
    { label: 'Compléments', short: 'Compléments', href: '/shop?cat=complements' },
    { label: 'Naturel', short: 'Naturel', href: '/shop?cat=naturel' },
    { label: 'Sport', short: 'Sport', href: '/shop?cat=sport' },
    { label: 'Matériel', short: 'Matériel', href: '/shop?cat=orthopedie' },
    { label: 'Promotions', href: '/shop?promo=1', highlight: true },
  ];

  return (
    <>
      <div className="bg-gray-900 text-white text-xs py-2 px-3 sm:px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2 sm:gap-3">
          <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
            <span className="whitespace-nowrap">★★★★ 4,8/5</span>
            <span className="hidden sm:inline whitespace-nowrap">• Pharmacie agréée</span>
          </div>
          <div className="hidden lg:block text-center flex-1 px-4">
            <span className="whitespace-nowrap">Click & Collect ✦ Livraison offerte dès 59 €</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 md:gap-4 text-xs flex-shrink-0">
            <div className="flex gap-1 whitespace-nowrap">
              <a href="#" className="hover:text-pharma-lime transition-all duration-300">FR</a>
              <span className="text-gray-500">|</span>
              <a href="#" className="hover:text-pharma-lime transition-all duration-300">EN</a>
            </div>
            <Link to="/contact" className="hover:text-pharma-lime transition-all duration-300 whitespace-nowrap hidden sm:inline">
              Contact
            </Link>
            <Link
              to={user ? '/dashboard' : '/login'}
              className="hover:text-pharma-lime transition-all duration-300 whitespace-nowrap"
            >
              {user ? 'Dashboard' : 'Compte'}
            </Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex items-center justify-between gap-3 sm:gap-4 h-16 md:h-20">
            <Link
              to="/"
              className="flex items-center gap-2 sm:gap-3 font-bold text-pharma-primaryDark tracking-tight flex-shrink-0 group"
            >
              <img
                src="/images/logo.png"
                alt="Logo Pharmacie"
                className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 object-cover shadow-glow-green bg-white group-hover:shadow-glow-lime transition-all duration-500 group-hover:scale-110 rounded-full"
              />
              <div className="flex flex-col">
                <span className="hidden lg:inline text-xl xl:text-2xl leading-tight">Pharmacie Nouvelle d'Ivry</span>
                <span className="hidden md:inline lg:hidden text-lg leading-tight">Pharmacie N. d'Ivry</span>
                <span className="inline md:hidden text-base leading-tight">PN d'Ivry</span>
              </div>
            </Link>

            <div className="hidden md:flex flex-1 max-w-xl lg:max-w-2xl mx-4 lg:mx-8">
              <div className="relative w-full">
                <input
                  type="search"
                  placeholder="Rechercher..."
                  className="w-full pl-10 pr-4 py-2.5 lg:py-3 bg-pharma-light border border-gray-300 focus:outline-none focus:border-pharma-lime focus:shadow-hover-soft transition-all duration-500 text-sm lg:text-base placeholder-gray-500"
                />
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 lg:w-5 lg:h-5" />
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 md:gap-5 flex-shrink-0">
              <button
                className="hidden sm:block text-gray-600 hover:text-pharma-green hover:scale-110 hover:drop-shadow-lg transition-all duration-300"
                aria-label="Favoris"
              >
                <Heart className="w-5 h-5 md:w-6 md:h-6" />
              </button>
              <Link
                to="/cart"
                className="relative text-gray-600 hover:text-pharma-lime hover:scale-110 hover:drop-shadow-lg transition-all duration-300"
                aria-label="Panier"
              >
                <ShoppingBag className="w-5 h-5 md:w-6 md:h-6" />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-pharma-lime text-white text-xs font-bold w-4 h-4 md:w-5 md:h-5 flex items-center justify-center animate-pulse-slow">
                    {cartCount}
                  </span>
                )}
              </Link>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden text-gray-700 focus:outline-none hover:text-pharma-lime transition-all duration-300"
                aria-label="Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          <nav className="hidden md:block border-t border-gray-100">
            <div className="overflow-x-auto scrollbar-hide">
              <ul className="flex items-center justify-start lg:justify-center gap-4 lg:gap-6 xl:gap-8 py-3 px-2 text-xs lg:text-sm font-medium whitespace-nowrap min-w-max lg:min-w-0">
                {menuItems.map((item, idx) => (
                  <li key={idx} className="relative group flex-shrink-0">
                    <Link
                      to={item.href}
                      className={`${
                        item.highlight
                          ? 'text-pharma-lime font-semibold hover:text-pharma-lime-light hover:drop-shadow-md'
                          : 'text-gray-800 hover:text-pharma-emerald'
                      } transition-all duration-300 py-2 inline-block relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-gradient-nature after:w-0 hover:after:w-full after:transition-all after:duration-500`}
                    >
                      <span className="hidden lg:inline">{item.label}</span>
                      <span className="inline lg:hidden">{item.short || item.label}</span>
                    </Link>
                    {item.hasDropdown && (
                      <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform scale-95 group-hover:scale-100 origin-top pointer-events-none group-hover:pointer-events-auto">
                        <div className="bg-white shadow-hover-soft p-4 lg:p-6 min-w-[200px] lg:min-w-[240px] border border-gray-100 animate-fade-scale">
                          <ul className="space-y-2 lg:space-y-3 text-gray-700 text-xs lg:text-sm">
                            <li>
                              <Link to="/shop?cat=douleur" className="hover:text-pharma-lime hover:translate-x-2 block transition-all duration-300 py-1">
                                Douleurs & fièvre
                              </Link>
                            </li>
                            <li>
                              <Link to="/shop?cat=rhume" className="hover:text-pharma-lime hover:translate-x-2 block transition-all duration-300 py-1">
                                Rhume – Toux
                              </Link>
                            </li>
                            <li>
                              <Link to="/shop?cat=digestion" className="hover:text-pharma-lime hover:translate-x-2 block transition-all duration-300 py-1">
                                Digestion & transit
                              </Link>
                            </li>
                            <li>
                              <Link to="/shop?cat=sommeil" className="hover:text-pharma-lime hover:translate-x-2 block transition-all duration-300 py-1">
                                Sommeil & stress
                              </Link>
                            </li>
                            <li>
                              <Link to="/shop?cat=allergies" className="hover:text-pharma-lime hover:translate-x-2 block transition-all duration-300 py-1">
                                Allergies & yeux
                              </Link>
                            </li>
                          </ul>
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-50 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <div
            className="bg-white h-full w-4/5 max-w-xs shadow-2xl overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-center mb-8 pb-4 border-b">
                <h2 className="text-xl font-bold text-pharma-primaryDark">Menu</h2>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-gray-600 hover:text-gray-900"
                  aria-label="Fermer"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mb-6">
                <div className="relative">
                  <input
                    type="search"
                    placeholder="Rechercher..."
                    className="w-full pl-10 pr-4 py-2.5 bg-pharma-light border border-gray-300 focus:outline-none focus:border-pharma-lime focus:shadow-hover-soft transition-all duration-500 text-sm"
                  />
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
                </div>
              </div>

              <ul className="space-y-1">
                {menuItems.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`block py-3 px-4 transition-all duration-300 ${
                        item.highlight
                          ? 'text-pharma-lime font-semibold hover:bg-pharma-green-lighter hover:shadow-hover-soft hover:translate-x-2'
                          : 'text-gray-800 hover:bg-pharma-green-lighter/50 hover:translate-x-2'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-4 mt-4 border-t">
                  <Link
                    to="/contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 px-4 text-gray-800 hover:bg-pharma-green-lighter/50 hover:translate-x-2 transition-all duration-300"
                  >
                    Nous contacter
                  </Link>
                </li>
                <li>
                  <Link
                    to={user ? '/dashboard' : '/login'}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 px-4 text-gray-800 hover:bg-pharma-green-lighter/50 hover:translate-x-2 transition-all duration-300"
                  >
                    {user ? 'Tableau de bord' : 'Mon compte'}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
