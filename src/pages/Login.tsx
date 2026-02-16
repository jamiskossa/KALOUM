import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Lock, Mail } from 'lucide-react';

export function Login() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signIn(email, password);
      navigate('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Erreur de connexion');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'linear-gradient(135deg, #1E6F3D 0%, #2E9E4F 35%, #6BCB77 55%, #F4D35E 75%, #F28C28 100%)' }}>
      <div className="bg-white rounded-[30px] shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
            Pharmacie
          </h1>
          <p className="text-xl" style={{ color: '#2E9E4F' }}>
            Nouvelle d'Ivry
          </p>
          <p className="text-sm mt-2" style={{ color: '#6A6A6A' }}>
            Connectez-vous à votre espace
          </p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6A6A6A]" size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-12 pr-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                placeholder="votre@email.fr"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
              Mot de passe
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6A6A6A]" size={20} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-12 pr-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-full text-white font-medium transition-all hover:shadow-lg disabled:opacity-50"
            style={{ background: 'linear-gradient(90deg, #2E9E4F, #6BCB77)' }}
          >
            {loading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <p className="text-center mt-6 text-sm" style={{ color: '#6A6A6A' }}>
          Pas encore de compte ?{' '}
          <a href="/inscription" className="font-medium" style={{ color: '#2E9E4F' }}>
            S'inscrire
          </a>
        </p>
      </div>
    </div>
  );
}
