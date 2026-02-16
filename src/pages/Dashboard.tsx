import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Package, TrendingUp, Users, MessageSquare, Calendar, AlertTriangle } from 'lucide-react';

export function Dashboard() {
  const { profile } = useAuth();
  const [stats, setStats] = useState({
    totalProducts: 0,
    lowStockProducts: 0,
    totalOrders: 0,
    pendingAppointments: 0,
    unreadMessages: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [products, orders, appointments] = await Promise.all([
        supabase.from('products').select('id, stock_quantity, stock_alert_threshold'),
        supabase.from('orders').select('id'),
        supabase.from('appointments').select('id').eq('status', 'pending'),
      ]);

      const lowStock = products.data?.filter(p => p.stock_quantity < p.stock_alert_threshold).length || 0;

      setStats({
        totalProducts: products.data?.length || 0,
        lowStockProducts: lowStock,
        totalOrders: orders.data?.length || 0,
        pendingAppointments: appointments.data?.length || 0,
        unreadMessages: 0,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const StatCard = ({ icon: Icon, label, value, color, bgColor }: any) => (
    <div className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: bgColor }}>
          <Icon className="text-white" size={24} />
        </div>
        <span className="text-3xl font-bold" style={{ color }}>
          {value}
        </span>
      </div>
      <p className="font-medium" style={{ color: '#6A6A6A' }}>
        {label}
      </p>
    </div>
  );

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
          Bonjour, {profile?.prenom} !
        </h1>
        <p style={{ color: '#6A6A6A' }}>
          Bienvenue sur votre tableau de bord Pharmacie Nouvelle d'Ivry
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={Package}
          label="Produits"
          value={stats.totalProducts}
          color="#2E9E4F"
          bgColor="linear-gradient(135deg, #2E9E4F, #6BCB77)"
        />
        <StatCard
          icon={AlertTriangle}
          label="Stock Faible"
          value={stats.lowStockProducts}
          color="#F28C28"
          bgColor="linear-gradient(135deg, #F28C28, #FFB866)"
        />
        <StatCard
          icon={Calendar}
          label="RDV en attente"
          value={stats.pendingAppointments}
          color="#F4D35E"
          bgColor="linear-gradient(135deg, #F4D35E, #FFE88C)"
        />
        <StatCard
          icon={MessageSquare}
          label="Messages"
          value={stats.unreadMessages}
          color="#1E6F3D"
          bgColor="linear-gradient(135deg, #1E6F3D, #2E9E4F)"
        />
      </div>

      {stats.lowStockProducts > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-[20px] p-6 mb-6">
          <div className="flex items-center space-x-3">
            <AlertTriangle className="text-red-600" size={24} />
            <div>
              <h3 className="font-bold text-red-800">Alerte Stock</h3>
              <p className="text-red-600 text-sm">
                {stats.lowStockProducts} produit(s) nécessite(nt) une attention immédiate
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] p-8">
        <h2 className="text-2xl font-bold mb-4" style={{ color: '#2B2B2B' }}>
          Accès rapide
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          <a
            href="/dashboard/produits"
            className="p-6 rounded-[20px] text-center transition-all hover:shadow-lg"
            style={{ background: 'linear-gradient(180deg, rgba(107,203,119,0.15), rgba(255,255,255,0.8))' }}
          >
            <Package size={32} className="mx-auto mb-3" style={{ color: '#2E9E4F' }} />
            <span className="font-medium" style={{ color: '#2B2B2B' }}>
              Gérer les produits
            </span>
          </a>
          <a
            href="/dashboard/stock"
            className="p-6 rounded-[20px] text-center transition-all hover:shadow-lg"
            style={{ background: 'linear-gradient(180deg, rgba(107,203,119,0.15), rgba(255,255,255,0.8))' }}
          >
            <TrendingUp size={32} className="mx-auto mb-3" style={{ color: '#2E9E4F' }} />
            <span className="font-medium" style={{ color: '#2B2B2B' }}>
              Gérer le stock
            </span>
          </a>
          <a
            href="/dashboard/messagerie"
            className="p-6 rounded-[20px] text-center transition-all hover:shadow-lg"
            style={{ background: 'linear-gradient(180deg, rgba(107,203,119,0.15), rgba(255,255,255,0.8))' }}
          >
            <MessageSquare size={32} className="mx-auto mb-3" style={{ color: '#2E9E4F' }} />
            <span className="font-medium" style={{ color: '#2B2B2B' }}>
              Messagerie
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
