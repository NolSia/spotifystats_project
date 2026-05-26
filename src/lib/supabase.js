import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = supabaseUrl && supabaseAnonKey ? createClient(supabaseUrl, supabaseAnonKey) : null;

export async function fetchSpotifyHistory() {
  if (!supabase) {
    console.warn('Supabase client is not initialized: VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY is missing.');
    return [];
  }

  const { data, error } = await supabase.from('spotify_history').select('*');
  if (error) {
    throw new Error(error.message);
  }
  return data;
}
