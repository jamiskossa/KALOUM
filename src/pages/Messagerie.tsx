import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import { Send, Search } from 'lucide-react';

interface Conversation {
  id: string;
  participants: string[];
  participant_names: string[];
  last_message: string | null;
  last_message_at: string | null;
}

interface Message {
  id: string;
  sender_id: string;
  sender_name: string;
  message: string;
  read: boolean;
  created_at: string;
}

export function Messagerie() {
  const { user, profile } = useAuth();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      loadConversations();
    }
  }, [user]);

  useEffect(() => {
    if (selectedConversation) {
      loadMessages(selectedConversation);

      const subscription = supabase
        .channel(`messages:${selectedConversation}`)
        .on('postgres_changes', {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `conversation_id=eq.${selectedConversation}`,
        }, (payload) => {
          setMessages(prev => [...prev, payload.new as Message]);
        })
        .subscribe();

      return () => {
        subscription.unsubscribe();
      };
    }
  }, [selectedConversation]);

  const loadConversations = async () => {
    if (!user) return;

    try {
      const { data, error } = await supabase
        .from('conversations')
        .select('*')
        .contains('participants', [user.id])
        .order('last_message_at', { ascending: false });

      if (error) throw error;
      setConversations(data || []);
    } catch (error) {
      console.error('Error loading conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMessages = async (conversationId: string) => {
    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('conversation_id', conversationId)
        .order('created_at', { ascending: true });

      if (error) throw error;
      setMessages(data || []);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConversation || !user || !profile) return;

    try {
      const { error } = await supabase.from('messages').insert({
        conversation_id: selectedConversation,
        sender_id: user.id,
        sender_name: `${profile.prenom} ${profile.nom}`,
        message: newMessage.trim(),
        read: false,
      });

      if (error) throw error;

      await supabase
        .from('conversations')
        .update({
          last_message: newMessage.trim(),
          last_message_at: new Date().toISOString(),
        })
        .eq('id', selectedConversation);

      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)]">
      <div className="mb-6">
        <h1 className="text-4xl font-bold mb-2" style={{ color: '#2B2B2B' }}>
          Messagerie
        </h1>
        <p style={{ color: '#6A6A6A' }}>
          Communiquez avec votre équipe et vos clients
        </p>
      </div>

      <div className="grid grid-cols-3 gap-6 h-[calc(100%-8rem)]">
        <div className="col-span-1 bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] overflow-hidden flex flex-col">
          <div className="p-4 border-b border-[#E8EFEA]">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#6A6A6A]" size={18} />
              <input
                type="text"
                placeholder="Rechercher..."
                className="w-full pl-10 pr-3 py-2 rounded-lg border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors text-sm"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {conversations.length === 0 ? (
              <div className="text-center py-8 px-4">
                <p className="text-sm" style={{ color: '#6A6A6A' }}>
                  Aucune conversation
                </p>
              </div>
            ) : (
              conversations.map(conv => {
                const otherNames = conv.participant_names.filter((_, idx) => conv.participants[idx] !== user?.id);
                return (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(conv.id)}
                    className={`w-full p-4 text-left border-b border-[#E8EFEA] hover:bg-[#FAFBF7] transition-colors ${
                      selectedConversation === conv.id ? 'bg-[#E8EFEA]' : ''
                    }`}
                  >
                    <div className="font-medium mb-1" style={{ color: '#2B2B2B' }}>
                      {otherNames.join(', ')}
                    </div>
                    {conv.last_message && (
                      <p className="text-sm truncate" style={{ color: '#6A6A6A' }}>
                        {conv.last_message}
                      </p>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>

        <div className="col-span-2 bg-white rounded-[20px] shadow-sm border border-[#E8EFEA] flex flex-col">
          {selectedConversation ? (
            <>
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {messages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender_id === user?.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-[20px] px-4 py-3 ${
                        msg.sender_id === user?.id
                          ? 'bg-gradient-to-r from-[#2E9E4F] to-[#6BCB77] text-white'
                          : 'bg-[#E8EFEA]'
                      }`}
                    >
                      {msg.sender_id !== user?.id && (
                        <p className="text-xs font-medium mb-1" style={{ color: '#2B2B2B' }}>
                          {msg.sender_name}
                        </p>
                      )}
                      <p className={msg.sender_id === user?.id ? 'text-white' : ''} style={{ color: msg.sender_id === user?.id ? 'white' : '#2B2B2B' }}>
                        {msg.message}
                      </p>
                      <p className={`text-xs mt-1 ${msg.sender_id === user?.id ? 'text-white/70' : 'text-[#6A6A6A]'}`}>
                        {new Date(msg.created_at).toLocaleTimeString('fr-FR', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={sendMessage} className="p-4 border-t border-[#E8EFEA]">
                <div className="flex items-center space-x-3">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Tapez votre message..."
                    className="flex-1 px-4 py-3 rounded-full border-2 border-[#E8EFEA] focus:border-[#6BCB77] focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white transition-all hover:shadow-lg disabled:opacity-50"
                    style={{ background: 'linear-gradient(90deg, #2E9E4F, #6BCB77)' }}
                  >
                    <Send size={20} />
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <p style={{ color: '#6A6A6A' }}>
                Sélectionnez une conversation pour commencer
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
