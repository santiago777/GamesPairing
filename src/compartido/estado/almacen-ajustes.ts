import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import {
  aplicarPreferenciaIdioma,
  type PreferenciaIdioma,
} from '@/i18n/configuracion';

interface EstadoAjustes {
  preferenciaIdioma: PreferenciaIdioma;
  hidratado: boolean;
  establecerPreferenciaIdioma: (preferencia: PreferenciaIdioma) => Promise<void>;
  marcarHidratado: () => void;
}

export const useAlmacenAjustes = create<EstadoAjustes>()(
  persist(
    (set) => ({
      preferenciaIdioma: 'automatico',
      hidratado: false,
      establecerPreferenciaIdioma: async (preferencia) => {
        set({ preferenciaIdioma: preferencia });
        await aplicarPreferenciaIdioma(preferencia);
      },
      marcarHidratado: () => set({ hidratado: true }),
    }),
    {
      name: 'gamespairing-ajustes',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (estado) => ({
        preferenciaIdioma: estado.preferenciaIdioma,
      }),
      onRehydrateStorage: () => (estado) => {
        estado?.marcarHidratado();
        if (estado) {
          void aplicarPreferenciaIdioma(estado.preferenciaIdioma);
        }
      },
    },
  ),
);
