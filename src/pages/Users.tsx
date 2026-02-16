import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Users as UsersIcon, Shield, User, Search } from 'lucide-react';

interface UserProfile {
  id: string;
  role: 'admin' | 'collaborateur' | 'client';
  nom: string;
  prenom: string;
  email: string;
  telephone: string | null;
  active: boolean;
  created_at: string;
}

export function Users() {
  const { profile } = useAuth();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (profile?.role === 'admin') {
      loadUsers();
    }
  }, [profile]);

  const loadUsers = async () => {
    try {
      const { data: profilesData, error: profilesError } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (profilesError) throw profilesError;

      const { data: { users: authUsers }, error: authError } = await supabase.auth.admin.listUsers();

      const usersWithEmail = profilesData?.map(p => {
        const authUser = authUsers?.find(u => u.id === p.id);
        return {
          ...p,
          email: authUser?.email || '',
        };
      }) || [];

      setUsers(usersWithEmail);
    } catch (error) {
      console.error('Error loading users:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleUserStatus = async (userId: string, currentStatus: boolean) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ active: !currentStatus })
        .eq('id', userId);

      if (error) throw error;
      loadUsers();
    } catch (error) {
      console.error('Error updating user status:', error);
    }
  };

  const updateUserRole = async (userId: string, newRole: 'admin' | 'collaborateur' | 'client') => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update({ role: newRole })
        .eq('id', userId);

      if (error) throw error;
      loadUsers();
    } catch (error) {
      console.error('Error updating user role:', error);
    }
  };

  const filteredUsers = users.filter(user =>
    user.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return 'Administrateur';
      case 'collaborateur':
        return 'Collaborateur';
      case 'client':
        return 'Client';
      default:
        return role;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'bg-red-100 text-red-600';
      case 'collaborateur':
        return 'bg-blue-100 text-blue-600';
      case 'client':
        return 'bg-green-100 text-green-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  if (profile?.role !== 'admin') {
    return (
      <div className="text-center py-12">
        <Shield size={48} className="mx-auto mb-4 text-red-500" />
        <p style={{ color: '#6A6A6A' }}>Accès réservé aux administrateurs</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
          Gestion des Utilisateurs
        </h1>
        <p style={{ color: '#6A6A6A' }}>
          Gérez les rôles et permissions
        </p>
      </div>

      <div className="bg-white rounded-[20px] p-6 shadow-sm border border-[#E8EFEA] mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6A6A6A]" size={20} />
          <input
            type="text"
            placeholder="Rechercher un utilisateur..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
          />
        </div>
      </div>

      <div className="grid gap-6">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] p-6 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#2E9E4F] to-[#6BCB77] flex items-center justify-center flex-shrink-0">
                  <User className="text-white" size={24} />
                </div>

                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-1" style={{ color: '#2B2B2B' }}>
                    {user.prenom} {user.nom}
                  </h3>
                  <p className="text-sm mb-3" style={{ color: '#6A6A6A' }}>
                    {user.email}
                  </p>

                  {user.telephone && (
                    <p className="text-sm mb-3" style={{ color: '#6A6A6A' }}>
                      {user.telephone}
                    </p>
                  )}

                  <div className="flex items-center space-x-2">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRoleColor(user.role)}`}>
                      {getRoleLabel(user.role)}
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        user.active ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {user.active ? 'Actif' : 'Inactif'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col space-y-2">
                <select
                  value={user.role}
                  onChange={(e) => updateUserRole(user.id, e.target.value as any)}
                  className="px-4 py-2 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors text-sm"
                >
                  <option value="client">Client</option>
                  <option value="collaborateur">Collaborateur</option>
                  <option value="admin">Admin</option>
                </select>

                <button
                  onClick={() => toggleUserStatus(user.id, user.active)}
                  className={`px-4 py-2 rounded-lg text-white text-sm font-medium ${
                    user.active ? 'bg-red-500 hover:bg-red-600' : 'bg-green-500 hover:bg-green-600'
                  }`}
                >
                  {user.active ? 'Désactiver' : 'Activer'}
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredUsers.length === 0 && !loading && (
          <div className="text-center py-12">
            <UsersIcon size={48} className="mx-auto mb-4" style={{ color: '#E8EFEA' }} />
            <p style={{ color: '#6A6A6A' }}>Aucun utilisateur trouvé</p>
          </div>
        )}
      </div>
    </div>
  );
}
