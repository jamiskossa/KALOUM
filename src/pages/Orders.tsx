import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Package, Clock, CheckCircle, XCircle, Search } from 'lucide-react';

interface Order {
  id: string;
  client_id: string;
  client_name: string;
  items: any;
  total_amount: number;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export function Orders() {
  const { user, profile } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    loadOrders();
  }, [user, profile]);

  const loadOrders = async () => {
    if (!user) return;

    try {
      let query = supabase.from('orders').select('*').order('created_at', { ascending: false });

      if (profile?.role === 'client') {
        query = query.eq('client_id', user.id);
      }

      const { data, error } = await query;

      if (error) throw error;
      setOrders(data || []);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: Order['status']) => {
    try {
      const { error } = await supabase
        .from('orders')
        .update({ status: newStatus })
        .eq('id', orderId);

      if (error) throw error;
      loadOrders();
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  const filteredOrders = orders.filter(order =>
    order.client_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'En attente';
      case 'processing':
        return 'En cours';
      case 'completed':
        return 'Complété';
      case 'cancelled':
        return 'Annulé';
      default:
        return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-600';
      case 'processing':
        return 'bg-blue-100 text-blue-600';
      case 'completed':
        return 'bg-green-100 text-green-600';
      case 'cancelled':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock size={18} />;
      case 'processing':
        return <Package size={18} />;
      case 'completed':
        return <CheckCircle size={18} />;
      case 'cancelled':
        return <XCircle size={18} />;
      default:
        return <Package size={18} />;
    }
  };

  const isStaff = profile?.role === 'admin' || profile?.role === 'collaborateur';

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
          {profile?.role === 'client' ? 'Mes Commandes' : 'Gestion des Commandes'}
        </h1>
        <p style={{ color: '#6A6A6A' }}>
          {profile?.role === 'client'
            ? 'Suivez vos commandes en temps réel'
            : 'Gérez et suivez toutes les commandes'}
        </p>
      </div>

      <div className="bg-white rounded-[20px] p-6 shadow-sm border border-[#E8EFEA] mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6A6A6A]" size={20} />
          <input
            type="text"
            placeholder="Rechercher une commande..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
          />
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 border-4 border-[#6BCB77] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p style={{ color: '#6A6A6A' }}>Chargement des commandes...</p>
        </div>
      ) : filteredOrders.length === 0 ? (
        <div className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] p-12 text-center">
          <Package size={48} className="mx-auto mb-4" style={{ color: '#E8EFEA' }} />
          <p style={{ color: '#6A6A6A' }}>Aucune commande trouvée</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] p-6 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold" style={{ color: '#2B2B2B' }}>
                      Commande #{order.id.slice(0, 8)}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      <span>{getStatusLabel(order.status)}</span>
                    </span>
                  </div>

                  <p className="text-sm mb-2" style={{ color: '#6A6A6A' }}>
                    Client: {order.client_name}
                  </p>

                  <p className="text-sm mb-2" style={{ color: '#6A6A6A' }}>
                    Date: {new Date(order.created_at).toLocaleDateString('fr-FR', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>

                  {order.notes && (
                    <p className="text-sm mt-2 p-3 bg-[#FAFBF7] rounded-lg" style={{ color: '#6A6A6A' }}>
                      Note: {order.notes}
                    </p>
                  )}
                </div>

                <div className="text-right">
                  <p className="text-2xl font-bold mb-4" style={{ color: '#2E9E4F' }}>
                    {order.total_amount.toFixed(2)} €
                  </p>

                  {isStaff && order.status !== 'completed' && order.status !== 'cancelled' && (
                    <div className="flex flex-col space-y-2">
                      {order.status === 'pending' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'processing')}
                          className="px-4 py-2 rounded-lg bg-blue-500 text-white text-sm hover:bg-blue-600 transition-colors"
                        >
                          Traiter
                        </button>
                      )}
                      {order.status === 'processing' && (
                        <button
                          onClick={() => updateOrderStatus(order.id, 'completed')}
                          className="px-4 py-2 rounded-lg bg-green-500 text-white text-sm hover:bg-green-600 transition-colors"
                        >
                          Compléter
                        </button>
                      )}
                      <button
                        onClick={() => updateOrderStatus(order.id, 'cancelled')}
                        className="px-4 py-2 rounded-lg bg-red-500 text-white text-sm hover:bg-red-600 transition-colors"
                      >
                        Annuler
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {order.items && (
                <div className="border-t border-[#E8EFEA] pt-4 mt-4">
                  <h4 className="font-semibold mb-2" style={{ color: '#2B2B2B' }}>
                    Articles commandés
                  </h4>
                  <div className="space-y-2">
                    {Array.isArray(order.items) ? order.items.map((item: any, idx: number) => (
                      <div key={idx} className="flex items-center justify-between p-2 bg-[#FAFBF7] rounded-lg">
                        <span className="text-sm" style={{ color: '#2B2B2B' }}>
                          {item.name || item.product_name || 'Article'}
                        </span>
                        <span className="text-sm" style={{ color: '#6A6A6A' }}>
                          Qté: {item.quantity || 1} × {item.price?.toFixed(2) || '0.00'} €
                        </span>
                      </div>
                    )) : (
                      <p className="text-sm" style={{ color: '#6A6A6A' }}>Détails non disponibles</p>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
