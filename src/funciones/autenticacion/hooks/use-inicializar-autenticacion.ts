import type { Session } from '@supabase/supabase-js';
import { useEffect } from 'react';

import { supabaseConfigurado, obtenerClienteSupabase } from '@/compartido/servicios/cliente-supabase';
import { useAlmacenAutenticacion } from '@/funciones/autenticacion/estado/almacen-autenticacion';
import {
  obtenerSesionActual,
  verificarRegistroCompleto,
} from '@/funciones/autenticacion/servicios/autenticacion';

export function useInicializarAutenticacion(): void {
  const establecerSesion = useAlmacenAutenticacion((estado) => estado.establecerSesion);
  const establecerCargando = useAlmacenAutenticacion((estado) => estado.establecerCargando);
  const establecerRegistro = useAlmacenAutenticacion((estado) => estado.establecerRegistro);
  const establecerPerfilCompleto = useAlmacenAutenticacion(
    (estado) => estado.establecerPerfilCompleto,
  );

  useEffect(() => {
    let activo = true;

    if (!supabaseConfigurado()) {
      establecerSesion(null);
      establecerRegistro(false, null);
      establecerCargando(false);
      return () => {
        activo = false;
      };
    }

    const actualizarDesdeSesion = async (sesion: Session | null): Promise<void> => {
      if (!activo) {
        return;
      }

      establecerSesion(sesion);

      if (!sesion) {
        establecerRegistro(false, null);
        establecerPerfilCompleto(false);
        establecerCargando(false);
        return;
      }

      establecerCargando(true);
      try {
        const estadoRegistro = await verificarRegistroCompleto(sesion.user.id);
        if (!activo) {
          return;
        }
        establecerRegistro(estadoRegistro.completo, estadoRegistro.apodo);
        establecerPerfilCompleto(estadoRegistro.perfilCompleto);
      } catch {
        if (!activo) {
          return;
        }
        establecerRegistro(false, null);
        establecerPerfilCompleto(false);
      } finally {
        if (activo) {
          establecerCargando(false);
        }
      }
    };

    void (async () => {
      try {
        const sesion = await obtenerSesionActual();
        await actualizarDesdeSesion(sesion);
      } catch {
        await actualizarDesdeSesion(null);
      }
    })();

    const { data } = obtenerClienteSupabase().auth.onAuthStateChange((_evento, sesion) => {
      // Diferimos las consultas para evitar bloquear el callback interno de Supabase.
      setTimeout(() => {
        void actualizarDesdeSesion(sesion);
      }, 0);
    });

    return () => {
      activo = false;
      data.subscription.unsubscribe();
    };
  }, [establecerCargando, establecerPerfilCompleto, establecerRegistro, establecerSesion]);
}
