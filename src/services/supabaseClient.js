import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env?.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env?.VITE_SUPABASE_ANON_KEY || '';

let supabase = null;
let isConfigured = false;

if (supabaseUrl && supabaseAnonKey) {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
    isConfigured = true;
    console.log('[Supabase] Initialized client successfully in production mode.');
  } catch (error) {
    console.warn('[Supabase] Failed to initialize client. Falling back to Mock Storage.', error);
  }
} else {
  console.log('[Supabase] Missing environment variables. Running in Local Mock Offline Mode.');
}

export { supabase, isConfigured };
export default supabase;
