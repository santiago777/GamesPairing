import type { Session } from '@supabase/supabase-js';
import { create } from 'zustand';

export interface DatosRegistroPendientes {
  apodo: string;
  fechaNacimiento: string;
}

interface EstadoAutenticacion {
  sesion: Session | null;
  cargando: boolean;
  registroCompleto: boolean;
  perfilCompleto: boolean;
  apodo: string | null;
  datosPendientes: DatosRegistroPendientes | null;
  establecerSesion: (sesion: Session | null) => void;
  establecerCargando: (cargando: boolean) => void;
  establecerRegistro: (completo: boolean, apodo: string | null) => void;
  establecerPerfilCompleto: (completo: boolean) => void;
  guardarDatosPendientes: (datos: DatosRegistroPendientes | null) => void;
}

export const useAlmacenAutenticacion = create<EstadoAutenticacion>()((set) => ({
  sesion: null,
  cargando: true,
  registroCompleto: false,
  perfilCompleto: false,
  apodo: null,
  datosPendientes: null,
  establecerSesion: (sesion) => set({ sesion }),
  establecerCargando: (cargando) => set({ cargando }),
  establecerRegistro: (registroCompleto, apodo) => set({ registroCompleto, apodo }),
  establecerPerfilCompleto: (perfilCompleto) => set({ perfilCompleto }),
  guardarDatosPendientes: (datosPendientes) => set({ datosPendientes }),
}));
