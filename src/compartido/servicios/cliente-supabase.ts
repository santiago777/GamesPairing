import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const adaptadorAlmacenamientoSeguro = {
  getItem: async (clave: string): Promise<string | null> => {
    if (Platform.OS === 'web') {
      return typeof window !== 'undefined' ? window.localStorage.getItem(clave) : null;
    }
    return SecureStore.getItemAsync(clave);
  },
  setItem: async (clave: string, valor: string): Promise<void> => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(clave, valor);
      }
      return;
    }
    await SecureStore.setItemAsync(clave, valor);
  },
  removeItem: async (clave: string): Promise<void> => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(clave);
      }
      return;
    }
    await SecureStore.deleteItemAsync(clave);
  },
};

let instanciaSupabase: SupabaseClient | null = null;

export function supabaseConfigurado(): boolean {
  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const claveAnon = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(url && claveAnon);
}

/**
 * Devuelve el cliente de Supabase configurado exclusivamente con la clave publica anon.
 * La clave service_role nunca debe incluirse en la aplicacion cliente.
 */
export function obtenerClienteSupabase(): SupabaseClient {
  if (instanciaSupabase) {
    return instanciaSupabase;
  }

  const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
  const claveAnon = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !claveAnon) {
    throw new Error(
      'Faltan EXPO_PUBLIC_SUPABASE_URL o EXPO_PUBLIC_SUPABASE_ANON_KEY en el entorno.',
    );
  }

  instanciaSupabase = createClient(url, claveAnon, {
    auth: {
      storage: adaptadorAlmacenamientoSeguro,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
      flowType: 'pkce',
    },
  });

  return instanciaSupabase;
}
