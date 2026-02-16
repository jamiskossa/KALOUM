import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Plus, Search, Edit, Trash2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  stock_quantity: number;
  is_active: boolean;
  created_at: string;
}

export function Products() {
  const { profile } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProducts(data || []);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const isAdmin = profile?.role === 'admin';

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
            Gestion des Produits
          </h1>
          <p style={{ color: '#6A6A6A' }}>
            Gérez votre catalogue de produits
          </p>
        </div>
        {isAdmin && (
          <button
            className="flex items-center space-x-2 px-6 py-3 rounded-full text-white font-medium transition-all duration-300 hover:shadow-lg"
            style={{ background: 'linear-gradient(90deg, #2E9E4F, #6BCB77)' }}
          >
            <Plus size={20} />
            <span>Ajouter un produit</span>
          </button>
        )}
      </div>

      <div className="bg-white rounded-[20px] p-6 shadow-sm border border-[#E8EFEA] mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6A6A6A]" size={20} />
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] overflow-hidden">
        {loading ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 border-4 border-[#6BCB77] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p style={{ color: '#6A6A6A' }}>Chargement des produits...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <p style={{ color: '#6A6A6A' }}>Aucun produit trouvé</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#E8EFEA]">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#2B2B2B' }}>
                    Nom
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#2B2B2B' }}>
                    Prix
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#2B2B2B' }}>
                    Stock
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#2B2B2B' }}>
                    Statut
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: '#2B2B2B' }}>
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E8EFEA]">
                {filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-[#FAFBF7] transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-medium" style={{ color: '#2B2B2B' }}>
                        {product.name}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span style={{ color: '#2B2B2B' }}>
                        {product.price.toFixed(2)} €
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          product.stock_quantity < 10
                            ? 'bg-red-100 text-red-600'
                            : 'bg-green-100 text-green-600'
                        }`}
                      >
                        {product.stock_quantity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          product.is_active
                            ? 'bg-green-100 text-green-600'
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {product.is_active ? 'Actif' : 'Inactif'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button className="p-2 hover:bg-[#E8EFEA] rounded-lg transition-colors">
                          <Edit size={18} style={{ color: '#2E9E4F' }} />
                        </button>
                        {isAdmin && (
                          <button className="p-2 hover:bg-red-50 rounded-lg transition-colors">
                            <Trash2 size={18} className="text-red-500" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
