import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function PublicFooter() {
  const [email, setEmail] = useState('');
  const [accepted, setAccepted] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && accepted) {
      alert('Inscription à la newsletter en cours...');
      setEmail('');
      setAccepted(false);
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <h3 className="text-white text-xl font-bold mb-6">Pharmacie Nouvelle d'Ivry</h3>
            <p className="mb-4">
              40 Rue Marat<br />
              94200 Ivry-sur-Seine
            </p>
            <p className="mb-2">
              <strong>Tél :</strong>{' '}
              <a href="tel:+33146723176" className="hover:text-pharma-green transition-all duration-300">
                01 46 72 31 76
              </a>
            </p>
            <p className="mb-4">
              <strong>Mail :</strong>{' '}
              <a
                href="mailto:komarafanta@yahoo.fr"
                className="hover:text-pharma-green transition-all duration-300"
              >
                komarafanta@yahoo.fr
              </a>
            </p>

            <h4 className="text-white font-semibold mb-3">Horaires d'ouverture</h4>
            <ul className="text-sm space-y-1">
              <li>Lundi – Vendredi : 09h00 – 20h00</li>
              <li>Samedi : 09h00 – 19h00</li>
              <li>Dimanche : Fermé</li>
            </ul>
            <p className="text-xs mt-4 italic">Pause déjeuner ~12h30–14h00</p>
          </div>

          <div>
            <h3 className="text-white text-xl font-bold mb-6">Service client</h3>
            <p className="mb-4 text-sm">
              Du lundi au vendredi : 9h30 – 17h30<br />
              Le samedi : 9h – 17h (prix appel local)
            </p>
            <Link
              to="/contact"
              className="inline-block bg-gradient-nature text-white py-2 px-5 text-sm font-medium hover:shadow-hover-soft hover:scale-105 transition-all duration-500 mb-6"
            >
              Nous contacter
            </Link>

            <h4 className="text-white font-semibold mb-3">Notre société</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/about" className="hover:text-pharma-green hover:translate-x-2 transition-all duration-300 inline-block">
                  Qui sommes-nous ?
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-pharma-green hover:translate-x-2 transition-all duration-300 inline-block">
                  Contactez nos pharmaciens
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-pharma-green hover:translate-x-2 transition-all duration-300 inline-block">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-pharma-green hover:translate-x-2 transition-all duration-300 inline-block">
                  Le blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white text-xl font-bold mb-6">Informations</h3>
            <ul className="space-y-2 text-sm mb-8">
              <li>
                <Link to="/delivery" className="hover:text-pharma-green hover:translate-x-2 transition-all duration-300 inline-block">
                  Livraison
                </Link>
              </li>
              <li>
                <Link to="/payment" className="hover:text-pharma-green hover:translate-x-2 transition-all duration-300 inline-block">
                  Paiement sécurisé
                </Link>
              </li>
            </ul>

            <h4 className="text-white font-semibold mb-3">Newsletter</h4>
            <p className="text-sm mb-4">
              Recevez toutes les actualités, conseils et offres promotionnelles de votre
              pharmacie.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre email"
                className="px-4 py-3 bg-gray-800 border border-gray-700 focus:outline-none focus:border-pharma-lime focus:shadow-glow-emerald text-white placeholder-gray-400 transition-all duration-500"
                required
              />
              <label className="flex items-center text-xs">
                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={(e) => setAccepted(e.target.checked)}
                  className="mr-2 accent-pharma-lime"
                  required
                />
                J'accepte la{' '}
                <Link to="/privacy" className="text-pharma-green hover:text-pharma-green-light transition-all duration-300 ml-1">
                  politique de confidentialité
                </Link>
              </label>
              <button
                type="submit"
                className="bg-gradient-fresh text-white py-2 px-6 font-medium hover:shadow-hover-soft hover:scale-105 transition-all duration-500 self-start"
              >
                S'inscrire
              </button>
            </form>
          </div>

          <div className="md:text-right">
            <div className="flex justify-center md:justify-end gap-3 mb-6">
              <button className="text-white font-medium px-3 py-1 bg-gray-800 hover:bg-gradient-fresh hover:shadow-glow-emerald transition-all duration-500">
                FR
              </button>
              <button className="text-gray-400 hover:text-pharma-green transition-all duration-300">EN</button>
            </div>

            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/legal" className="hover:text-pharma-green hover:translate-x-2 transition-all duration-300 inline-block">
                  Mentions légales
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-pharma-green hover:translate-x-2 transition-all duration-300 inline-block">
                  Conditions générales de vente
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-pharma-green hover:translate-x-2 transition-all duration-300 inline-block">
                  Politique de confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm">
          <p>
            2014 – 2026 © Pharmacie Nouvelle d'Ivry est habilité par l'Agence Régionale de
            Santé d'Île-de-France depuis le 1er juillet 2014.
          </p>
          <p className="mt-2 text-gray-500">
            40 Rue Marat, 94200 Ivry-sur-Seine – Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
