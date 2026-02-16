import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  role: 'admin' | 'collaborateur' | 'client';
  nom: string;
  prenom: string;
  telephone: string | null;
  adresse: string | null;
  photo_url: string | null;
  active: boolean;
  created_at: string;
  updated_at: string;
};
