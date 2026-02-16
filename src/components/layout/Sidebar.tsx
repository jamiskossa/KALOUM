import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  LayoutDashboard,
  Package,
  BarChart3,
  ShoppingCart,
  FileText,
  BookOpen,
  Users,
  MessageSquare,
  Video,
  Settings,
  LogOut,
  User,
} from 'lucide-react';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  roles: ('admin' | 'collaborateur' | 'client')[];
}

const navItems: NavItem[] = [
  {
    path: '/dashboard',
    label: 'Tableau de bord',
    icon: <LayoutDashboard size={20} />,
    roles: ['admin', 'collaborateur', 'client'],
  },
  {
    path: '/dashboard/produits',
    label: 'Produits',
    icon: <Package size={20} />,
    roles: ['admin', 'collaborateur'],
  },
  {
    path: '/dashboard/stock',
    label: 'Gestion Stock',
    icon: <BarChart3 size={20} />,
    roles: ['admin', 'collaborateur'],
  },
  {
    path: '/dashboard/commandes',
    label: 'Commandes',
    icon: <ShoppingCart size={20} />,
    roles: ['admin', 'collaborateur', 'client'],
  },
  {
    path: '/dashboard/blog',
    label: 'Blog',
    icon: <FileText size={20} />,
    roles: ['admin', 'collaborateur'],
  },
  {
    path: '/dashboard/annuaire',
    label: 'Annuaire',
    icon: <BookOpen size={20} />,
    roles: ['admin', 'collaborateur'],
  },
  {
    path: '/dashboard/utilisateurs',
    label: 'Utilisateurs',
    icon: <Users size={20} />,
    roles: ['admin'],
  },
  {
    path: '/dashboard/messagerie',
    label: 'Messagerie',
    icon: <MessageSquare size={20} />,
    roles: ['admin', 'collaborateur', 'client'],
  },
  {
    path: '/dashboard/rendez-vous',
    label: 'Rendez-vous',
    icon: <Video size={20} />,
    roles: ['admin', 'collaborateur', 'client'],
  },
  {
    path: '/dashboard/parametres',
    label: 'Paramètres',
    icon: <Settings size={20} />,
    roles: ['admin'],
  },
];

export function Sidebar() {
  const location = useLocation();
  const { profile, signOut } = useAuth();

  if (!profile) return null;

  const filteredNavItems = navItems.filter(item => item.roles.includes(profile.role));

  return (
    <div className="w-64 h-screen fixed left-0 top-0 flex flex-col" style={{ background: 'linear-gradient(180deg, #1E6F3D, #2E9E4F)' }}>
      <div className="p-6">
        <h1 className="text-white text-2xl font-bold">Pharmacie</h1>
        <p className="text-[#E8EFEA] text-sm">Nouvelle d'Ivry</p>
      </div>

      <div className="flex-1 px-3 overflow-y-auto">
        <nav className="space-y-1">
          {filteredNavItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? 'bg-[#F4D35E] text-[#2B2B2B]'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {item.icon}
                <span className="text-sm font-medium">{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-white/20">
        <div className="flex items-center space-x-3 mb-4 px-2">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <User size={20} className="text-white" />
          </div>
          <div className="flex-1">
            <p className="text-white text-sm font-medium">
              {profile.prenom} {profile.nom}
            </p>
            <p className="text-[#E8EFEA] text-xs capitalize">{profile.role}</p>
          </div>
        </div>
        <button
          onClick={() => signOut()}
          className="flex items-center space-x-2 text-white hover:text-[#F4D35E] transition-colors w-full px-2 py-2 rounded-lg hover:bg-white/10"
        >
          <LogOut size={18} />
          <span className="text-sm">Déconnexion</span>
        </button>
      </div>
    </div>
  );
}
