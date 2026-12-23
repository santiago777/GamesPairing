import { useQuery } from '@tanstack/react-query';

import { supabaseConfigurado } from '@/compartido/servicios/cliente-supabase';
import { obtenerFichaJugador } from '@/funciones/perfil/servicios/perfil';

export const CLAVE_CONSULTA_FICHA = 'ficha-jugador';

/**
 * Obtiene la ficha del usuario con cache persistente de TanStack Query.
 * Sin conexion se sigue mostrando la ultima ficha guardada en cache.
 */
export function useFichaJugador(usuarioId: string | null) {
  return useQuery({
    queryKey: [CLAVE_CONSULTA_FICHA, usuarioId],
    enabled: Boolean(usuarioId && supabaseConfigurado()),
    queryFn: () => {
      if (!usuarioId) {
        throw new Error('Falta el identificador de usuario');
      }
      return obtenerFichaJugador(usuarioId);
    },
  });
}
