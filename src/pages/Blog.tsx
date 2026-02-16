import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';

interface BlogPost {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  status: 'draft' | 'published';
  author_name: string;
  publish_date: string | null;
  created_at: string;
}

export function Blog() {
  const { profile, user } = useAuth();
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    description: '',
    content: '',
    status: 'draft' as 'draft' | 'published',
  });

  const isAdmin = profile?.role === 'admin';

  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setPosts(data || []);
    } catch (error) {
      console.error('Error loading posts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !profile) return;

    try {
      const { error } = await supabase.from('blog_posts').insert({
        ...formData,
        author_id: user.id,
        author_name: `${profile.prenom} ${profile.nom}`,
        publish_date: formData.status === 'published' ? new Date().toISOString() : null,
      });

      if (error) throw error;

      setShowModal(false);
      setFormData({ title: '', slug: '', description: '', content: '', status: 'draft' });
      loadPosts();
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
            Gestion du Blog
          </h1>
          <p style={{ color: '#6A6A6A' }}>Créez et gérez vos articles</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 px-6 py-3 rounded-full text-white font-medium transition-all duration-300 hover:shadow-lg"
          style={{ background: 'linear-gradient(90deg, #2E9E4F, #6BCB77)' }}
        >
          <Plus size={20} />
          <span>Nouvel article</span>
        </button>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] p-6 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  post.status === 'published'
                    ? 'bg-green-100 text-green-600'
                    : 'bg-yellow-100 text-yellow-600'
                }`}
              >
                {post.status === 'published' ? 'Publié' : 'Brouillon'}
              </span>
            </div>

            <h3 className="text-xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
              {post.title}
            </h3>
            {post.description && (
              <p className="text-sm mb-4" style={{ color: '#6A6A6A' }}>
                {post.description}
              </p>
            )}

            <div className="text-xs mb-4" style={{ color: '#6A6A6A' }}>
              Par {post.author_name} • {new Date(post.created_at).toLocaleDateString('fr-FR')}
            </div>

            <div className="flex items-center space-x-2">
              <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-lg border-2 border-[#E8EFEA] hover:border-[#6BCB77] transition-colors">
                <Eye size={16} style={{ color: '#2E9E4F' }} />
                <span className="text-sm" style={{ color: '#2B2B2B' }}>
                  Voir
                </span>
              </button>
              <button className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-lg border-2 border-[#E8EFEA] hover:border-[#6BCB77] transition-colors">
                <Edit size={16} style={{ color: '#2E9E4F' }} />
                <span className="text-sm" style={{ color: '#2B2B2B' }}>
                  Modifier
                </span>
              </button>
              {isAdmin && (
                <button className="p-2 rounded-lg hover:bg-red-50 transition-colors">
                  <Trash2 size={16} className="text-red-500" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-[20px] p-8 max-w-2xl w-full my-8">
            <h2 className="text-2xl font-bold mb-6" style={{ color: '#2B2B2B' }}>
              Nouvel Article
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Titre
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => {
                    const title = e.target.value;
                    setFormData({
                      ...formData,
                      title,
                      slug: generateSlug(title),
                    });
                  }}
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Slug (URL)
                </label>
                <input
                  type="text"
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  required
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
                  rows={2}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Contenu
                </label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={8}
                  className="w-full px-4 py-3 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: '#2B2B2B' }}>
                  Statut
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: 'draft' })}
                    className={`py-3 rounded-lg border-2 transition-colors ${
                      formData.status === 'draft'
                        ? 'border-[#F4D35E] bg-[#F4D35E] text-white'
                        : 'border-[#E8EFEA] hover:border-[#F4D35E]'
                    }`}
                  >
                    Brouillon
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, status: 'published' })}
                    className={`py-3 rounded-lg border-2 transition-colors ${
                      formData.status === 'published'
                        ? 'border-[#2E9E4F] bg-[#2E9E4F] text-white'
                        : 'border-[#E8EFEA] hover:border-[#2E9E4F]'
                    }`}
                  >
                    Publier
                  </button>
                </div>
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
