import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Calendar, Clock, Video } from 'lucide-react';

interface Appointment {
  id: string;
  client_id: string;
  client_name: string;
  assigned_to: string | null;
  assigned_name: string | null;
  date: string;
  duration: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  notes: string | null;
  meet_link: string | null;
}

export function Appointments() {
  const { profile, user } = useAuth();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    duration: 30,
    notes: '',
  });

  const isStaff = profile?.role === 'admin' || profile?.role === 'collaborateur';

  useEffect(() => {
    loadAppointments();
  }, [user, profile]);

  const loadAppointments = async () => {
    if (!user) return;

    try {
      let query = supabase.from('appointments').select('*').order('date', { ascending: true });

      if (!isStaff) {
        query = query.eq('client_id', user.id);
      }

      const { data, error } = await query;

      if (error) throw error;
      setAppointments(data || []);
    } catch (error) {
      console.error('Error loading appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile) return;

    try {
      const dateTime = new Date(`${formData.date}T${formData.time}`);

      const { error } = await supabase.from('appointments').insert({
        client_id: user.id,
        client_name: `${profile.prenom} ${profile.nom}`,
        date: dateTime.toISOString(),
        duration: formData.duration,
        notes: formData.notes || null,
        status: 'pending',
      });

      if (error) throw error;

      setShowModal(false);
      setFormData({ date: '', time: '', duration: 30, notes: '' });
      loadAppointments();
    } catch (error) {
      console.error('Error creating appointment:', error);
    }
  };

  const updateStatus = async (id: string, status: Appointment['status']) => {
    try {
      const { error } = await supabase.from('appointments').update({ status }).eq('id', id);

      if (error) throw error;
      loadAppointments();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'pending':
        return 'En attente';
      case 'confirmed':
        return 'Confirmé';
      case 'completed':
        return 'Terminé';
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
      case 'confirmed':
        return 'bg-blue-100 text-blue-600';
      case 'completed':
        return 'bg-green-100 text-green-600';
      case 'cancelled':
        return 'bg-red-100 text-red-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
            Consultations Vidéo
          </h1>
          <p style={{ color: '#6A6A6A' }}>
            Gérez vos rendez-vous en ligne
          </p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 px-6 py-3 rounded-full text-white font-medium transition-all duration-300 hover:shadow-lg"
          style={{ background: 'linear-gradient(90deg, #2E9E4F, #6BCB77)' }}
        >
          <Plus size={20} />
          <span>Nouveau rendez-vous</span>
        </button>
      </div>

      <div className="grid gap-6">
        {appointments.map((apt) => (
          <div
            key={apt.id}
            className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] p-6 hover:shadow-md transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(apt.status)}`}>
                    {getStatusLabel(apt.status)}
                  </span>
                  {apt.meet_link && (
                    <span className="px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-600">
                      Lien disponible
                    </span>
                  )}
                </div>

                <div className="grid md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center space-x-2">
                    <Calendar size={18} style={{ color: '#2E9E4F' }} />
                    <span style={{ color: '#2B2B2B' }}>
                      {new Date(apt.date).toLocaleDateString('fr-FR')}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Clock size={18} style={{ color: '#2E9E4F' }} />
                    <span style={{ color: '#2B2B2B' }}>
                      {new Date(apt.date).toLocaleTimeString('fr-FR', {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Video size={18} style={{ color: '#2E9E4F' }} />
                    <span style={{ color: '#2B2B2B' }}>{apt.duration} min</span>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium" style={{ color: '#6A6A6A' }}>
                    Client: <span style={{ color: '#2B2B2B' }}>{apt.client_name}</span>
                  </p>
                  {apt.assigned_name && (
                    <p className="text-sm font-medium" style={{ color: '#6A6A6A' }}>
                      Assigné à: <span style={{ color: '#2B2B2B' }}>{apt.assigned_name}</span>
                    </p>
                  )}
                </div>

                {apt.notes && (
                  <p className="text-sm" style={{ color: '#6A6A6A' }}>
                    {apt.notes}
                  </p>
                )}
              </div>

              {isStaff && apt.status === 'pending' && (
                <div className="flex flex-col space-y-2">
                  <button
                    onClick={() => updateStatus(apt.id, 'confirmed')}
                    className="px-4 py-2 rounded-lg text-white text-sm font-medium"
                    style={{ background: 'linear-gradient(90deg, #2E9E4F, #6BCB77)' }}
                  >
                    Confirmer
                  </button>
                  <button
                    onClick={() => updateStatus(apt.id, 'cancelled')}
                    className="px-4 py-2 rounded-lg bg-red-500 text-white text-sm font-medium"
                  >
                    Annuler
                  </button>
                </div>
              )}

              {apt.status === 'confirmed' && apt.meet_link && (
                <a
                  href={apt.meet_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-lg text-white text-sm font-medium"
                  style={{ background: 'linear-gradient(90deg, #F4D35E, #F28C28)' }}
                >
                  Rejoindre
                </a>
              )}
            </div>
          </div>
        ))}

        {appointments.length === 0 && !loading && (
          <div className="text-center py-12">
            <Calendar size={48} className="mx-auto mb-4" style={{ color: '#E8EFEA' }} />
            <p style={{ color: '#6A6A6A' }}>Aucun rendez-vous programmé</p>
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[20px] p-8 max-w-md w-full">
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#2B2B2B' }}>
              Nouveau Rendez-vous
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Date
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Heure
                </label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Durée (minutes)
                </label>
                <select
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                >
                  <option value={15}>15 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={45}>45 minutes</option>
                  <option value={60}>1 heure</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Notes (optionnel)
                </label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                  placeholder="Motif de la consultation..."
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
                  Réserver
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
