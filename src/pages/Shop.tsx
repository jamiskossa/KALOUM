import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import PublicHeader from '../components/layout/PublicHeader';
import PublicFooter from '../components/layout/PublicFooter';

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Tous les produits' },
    { id: 'medicaments', label: 'Médicaments' },
    { id: 'sante', label: 'Santé & Bien-être' },
    { id: 'beaute', label: 'Beauté & Hygiène' },
    { id: 'bebe', label: 'Bébé & Enfant' },
    { id: 'complements', label: 'Compléments alimentaires' },
    { id: 'naturel', label: 'Médecines naturelles' },
  ];

  const products = [
    {
      id: 1,
      name: 'Doliprane 1000mg',
      category: 'medicaments',
      price: 3.99,
      image: 'https://images.pexels.com/photos/208518/pexels-photo-208518.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Paracétamol pour douleurs et fièvre',
    },
    {
      id: 2,
      name: 'Vitamine C 1000mg',
      category: 'complements',
      price: 12.99,
      image: 'https://images.pexels.com/photos/3786126/pexels-photo-3786126.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Complément alimentaire vitamine C',
    },
    {
      id: 3,
      name: 'Crème Hydratante Bio',
      category: 'beaute',
      price: 18.50,
      image: 'https://images.pexels.com/photos/3762880/pexels-photo-3762880.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Soin visage hydratant naturel',
    },
    {
      id: 4,
      name: 'Huile Essentielle Lavande',
      category: 'naturel',
      price: 9.90,
      image: 'https://images.pexels.com/photos/4207892/pexels-photo-4207892.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Huile essentielle bio 10ml',
    },
    {
      id: 5,
      name: 'Lait Bébé Bio',
      category: 'bebe',
      price: 15.99,
      image: 'https://images.pexels.com/photos/6393342/pexels-photo-6393342.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Lait infantile biologique',
    },
    {
      id: 6,
      name: 'Probiotiques Premium',
      category: 'sante',
      price: 24.90,
      image: 'https://images.pexels.com/photos/3683056/pexels-photo-3683056.jpeg?auto=compress&cs=tinysrgb&w=400',
      description: 'Probiotiques pour la flore intestinale',
    },
  ];

  const filteredProducts =
    selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      <PublicHeader />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-bold text-center mb-12">Notre Boutique en Ligne</h1>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-6 py-2 rounded-full font-medium transition ${
                  selectedCategory === cat.id
                    ? 'bg-pharma-primary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-xl transition group"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-pharma-primary font-bold text-lg">
                      {product.price.toFixed(2)} €
                    </span>
                    <button className="bg-pharma-primary text-white py-2 px-4 rounded-full hover:bg-pharma-primaryDark transition flex items-center gap-2">
                      <ShoppingBag className="w-4 h-4" />
                      <span>Ajouter</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-600">Aucun produit trouvé dans cette catégorie.</p>
            </div>
          )}
        </div>
      </section>

      <section className="bg-pharma-light py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Besoin d'un conseil ?</h2>
          <p className="text-gray-600 mb-6">
            Nos pharmaciens sont là pour vous aider à choisir les produits adaptés à vos besoins.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-pharma-primary text-white py-3 px-8 rounded-full font-medium hover:bg-pharma-primaryDark transition"
          >
            Contactez-nous
          </Link>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
