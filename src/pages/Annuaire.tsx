import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Search, Filter } from 'lucide-react';

interface AnnuaireEntry {
  id: string;
  type: 'fournisseur' | 'partenaire' | 'client';
  nom: string;
  description: string | null;
  telephone: string | null;
  email: string | null;
  adresse: string | null;
  contact_person: string | null;
  created_at: string;
}

export function Annuaire() {
  const { profile, user } = useAuth();
  const [entries, setEntries] = useState<AnnuaireEntry[]>([]);
  const [filteredEntries, setFilteredEntries] = useState<AnnuaireEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<'all' | 'fournisseur' | 'partenaire' | 'client'>('all');
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    type: 'fournisseur' as 'fournisseur' | 'partenaire' | 'client',
    nom: '',
    description: '',
    telephone: '',
    email: '',
    adresse: '',
    contact_person: '',
  });

  const isAdmin = profile?.role === 'admin';

  useEffect(() => {
    loadEntries();
  }, []);

  useEffect(() => {
    let filtered = entries;

    if (filterType !== 'all') {
      filtered = filtered.filter(e => e.type === filterType);
    }

    if (searchTerm) {
      filtered = filtered.filter(e =>
        e.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.email?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredEntries(filtered);
  }, [entries, filterType, searchTerm]);

  const loadEntries = async () => {
    try {
      const { data, error } = await supabase
        .from('annuaire')
        .select('*')
        .order('nom');

      if (error) throw error;
      setEntries(data || []);
      setFilteredEntries(data || []);
    } catch (error) {
      console.error('Error loading annuaire:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    try {
      const { error } = await supabase.from('annuaire').insert({
        ...formData,
        created_by: user.id,
      });

      if (error) throw error;

      setShowModal(false);
      setFormData({
        type: 'fournisseur',
        nom: '',
        description: '',
        telephone: '',
        email: '',
        adresse: '',
        contact_person: '',
      });
      loadEntries();
    } catch (error) {
      console.error('Error creating entry:', error);
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'fournisseur':
        return 'Fournisseur';
      case 'partenaire':
        return 'Partenaire';
      case 'client':
        return 'Client';
      default:
        return type;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'fournisseur':
        return 'bg-blue-100 text-blue-600';
      case 'partenaire':
        return 'bg-purple-100 text-purple-600';
      case 'client':
        return 'bg-green-100 text-green-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
            Annuaire
          </h1>
          <p style={{ color: '#6A6A6A' }}>
            Gérez vos contacts professionnels
          </p>
        </div>
        {isAdmin && (
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center space-x-2 px-6 py-3 rounded-full text-white font-medium transition-all duration-300 hover:shadow-lg"
            style={{ background: 'linear-gradient(90deg, #2E9E4F, #6BCB77)' }}
          >
            <Plus size={20} />
            <span>Nouveau contact</span>
          </button>
        )}
      </div>

      <div className="bg-white rounded-[20px] p-6 shadow-sm border border-[#E8EFEA] mb-6">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6A6A6A]" size={20} />
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
            />
          </div>

          <div className="flex items-center space-x-2">
            <Filter size={20} style={{ color: '#6A6A6A' }} />
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as any)}
              className="flex-1 px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
            >
              <option value="all">Tous les types</option>
              <option value="fournisseur">Fournisseurs</option>
              <option value="partenaire">Partenaires</option>
              <option value="client">Clients</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEntries.map((entry) => (
          <div
            key={entry.id}
            className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] p-6 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(entry.type)}`}>
                {getTypeLabel(entry.type)}
              </span>
            </div>

            <h3 className="text-xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
              {entry.nom}
            </h3>

            {entry.contact_person && (
              <p className="text-sm mb-2" style={{ color: '#6A6A6A' }}>
                Contact: {entry.contact_person}
              </p>
            )}

            {entry.email && (
              <p className="text-sm mb-2" style={{ color: '#2E9E4F' }}>
                {entry.email}
              </p>
            )}

            {entry.telephone && (
              <p className="text-sm mb-2" style={{ color: '#6A6A6A' }}>
                {entry.telephone}
              </p>
            )}

            {entry.adresse && (
              <p className="text-sm" style={{ color: '#6A6A6A' }}>
                {entry.adresse}
              </p>
            )}
          </div>
        ))}
      </div>

      {isAdmin && showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[20px] p-8 max-w-2xl w-full">
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#2B2B2B' }}>
              Nouveau Contact
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                >
                  <option value="fournisseur">Fournisseur</option>
                  <option value="partenaire">Partenaire</option>
                  <option value="client">Client</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Nom
                </label>
                <input
                  type="text"
                  value={formData.nom}
                  onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Personne de contact
                </label>
                <input
                  type="text"
                  value={formData.contact_person}
                  onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                    Téléphone
                  </label>
                  <input
                    type="tel"
                    value={formData.telephone}
                    onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Adresse
                </label>
                <textarea
                  value={formData.adresse}
                  onChange={(e) => setFormData({ ...formData, adresse: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
