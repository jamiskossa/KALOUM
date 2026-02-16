import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Product {
  id: string;
  name: string;
  stock_quantity: number;
  stock_alert_threshold: number;
}

interface StockMovement {
  id: string;
  product_id: string;
  type: 'entry' | 'exit';
  quantity: number;
  previous_quantity: number;
  new_quantity: number;
  notes: string | null;
  created_at: string;
  products: { name: string };
}

export function Stock() {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [movements, setMovements] = useState<StockMovement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    product_id: '',
    type: 'entry' as 'entry' | 'exit',
    quantity: 0,
    notes: '',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [productsRes, movementsRes] = await Promise.all([
        supabase.from('products').select('id, name, stock_quantity, stock_alert_threshold').order('name'),
        supabase
          .from('stock_movements')
          .select('*, products(name)')
          .order('created_at', { ascending: false })
          .limit(20),
      ]);

      if (productsRes.error) throw productsRes.error;
      if (movementsRes.error) throw movementsRes.error;

      setProducts(productsRes.data || []);
      setMovements(movementsRes.data || []);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const product = products.find(p => p.id === formData.product_id);
    if (!product) return;

    const quantityChange = formData.type === 'entry' ? formData.quantity : -formData.quantity;
    const newQuantity = product.stock_quantity + quantityChange;

    try {
      const [movementRes, updateRes] = await Promise.all([
        supabase.from('stock_movements').insert({
          product_id: formData.product_id,
          type: formData.type,
          quantity: formData.quantity,
          previous_quantity: product.stock_quantity,
          new_quantity: newQuantity,
          performed_by: user.id,
          notes: formData.notes || null,
        }),
        supabase.from('products').update({ stock_quantity: newQuantity }).eq('id', formData.product_id),
      ]);

      if (movementRes.error) throw movementRes.error;
      if (updateRes.error) throw updateRes.error;

      setShowModal(false);
      setFormData({ product_id: '', type: 'entry', quantity: 0, notes: '' });
      loadData();
    } catch (error) {
      console.error('Error creating movement:', error);
    }
  };

  const lowStockProducts = products.filter(p => p.stock_quantity < p.stock_alert_threshold);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
            Gestion du Stock
          </h1>
          <p style={{ color: '#6A6A6A' }}>Suivez et gérez votre inventaire</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 px-6 py-3 rounded-full text-white font-medium transition-all duration-300 hover:shadow-lg"
          style={{ background: 'linear-gradient(90deg, #2E9E4F, #6BCB77)' }}
        >
          <Plus size={20} />
          <span>Mouvement de stock</span>
        </button>
      </div>

      {lowStockProducts.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-[20px] p-6 mb-6">
          <h3 className="font-bold text-red-800 mb-2">Alerte Stock Faible</h3>
          <p className="text-red-600 text-sm mb-3">{lowStockProducts.length} produit(s) en stock faible</p>
          <div className="space-y-2">
            {lowStockProducts.map(product => (
              <div key={product.id} className="flex items-center justify-between bg-white px-4 py-2 rounded-lg">
                <span className="text-sm font-medium" style={{ color: '#2B2B2B' }}>
                  {product.name}
                </span>
                <span className="text-sm text-red-600 font-bold">Stock: {product.stock_quantity}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white p-6 rounded-[20px] shadow-sm border border-[#E8EFEA]">
          <h3 className="text-xl font-bold mb-4" style={{ color: '#2B2B2B' }}>
            Stock par Produit
          </h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {products.map(product => (
              <div key={product.id} className="flex items-center justify-between p-3 bg-[#FAFBF7] rounded-lg">
                <span className="font-medium" style={{ color: '#2B2B2B' }}>
                  {product.name}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    product.stock_quantity < product.stock_alert_threshold
                      ? 'bg-red-100 text-red-600'
                      : 'bg-green-100 text-green-600'
                  }`}
                >
                  {product.stock_quantity}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-[20px] shadow-sm border border-[#E8EFEA]">
          <h3 className="text-xl font-bold mb-4" style={{ color: '#2B2B2B' }}>
            Mouvements Récents
          </h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {movements.map(movement => (
              <div key={movement.id} className="flex items-center justify-between p-3 bg-[#FAFBF7] rounded-lg">
                <div className="flex items-center space-x-3">
                  {movement.type === 'entry' ? (
                    <TrendingUp className="text-green-600" size={20} />
                  ) : (
                    <TrendingDown className="text-red-600" size={20} />
                  )}
                  <div>
                    <p className="font-medium text-sm" style={{ color: '#2B2B2B' }}>
                      {movement.products.name}
                    </p>
                    <p className="text-xs" style={{ color: '#6A6A6A' }}>
                      {new Date(movement.created_at).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                </div>
                <span className={`font-bold ${movement.type === 'entry' ? 'text-green-600' : 'text-red-600'}`}>
                  {movement.type === 'entry' ? '+' : '-'}
                  {movement.quantity}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[20px] p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#2B2B2B' }}>
              Nouveau Mouvement
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Produit
                </label>
                <select
                  value={formData.product_id}
                  onChange={e => setFormData({ ...formData, product_id: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                >
                  <option value="">Sélectionner un produit</option>
                  {products.map(product => (
                    <option key={product.id} value={product.id}>
                      {product.name} (Stock: {product.stock_quantity})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Type
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'entry' })}
                    className={`py-3 rounded-lg border-2 transition-colors ${
                      formData.type === 'entry'
                        ? 'border-[#2E9E4F] bg-[#2E9E4F] text-white'
                        : 'border-[#E8EFEA] hover:border-[#6BCB77]'
                    }`}
                  >
                    Entrée
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, type: 'exit' })}
                    className={`py-3 rounded-lg border-2 transition-colors ${
                      formData.type === 'exit'
                        ? 'border-red-500 bg-red-500 text-white'
                        : 'border-[#E8EFEA] hover:border-red-300'
                    }`}
                  >
                    Sortie
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Quantité
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.quantity}
                  onChange={e => setFormData({ ...formData, quantity: parseInt(e.target.value) })}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Notes (optionnel)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={e => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-full border-2 border-[#E8EFEA] font-medium hover:bg-[#FAFBF7] transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-full text-white font-medium transition-all hover:shadow-lg"
                  style={{ background: 'linear-gradient(90deg, #2E9E4F, #6BCB77)' }}
                >
                  Enregistrer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
