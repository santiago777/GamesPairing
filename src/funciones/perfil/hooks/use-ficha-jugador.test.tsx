import { QueryClient, QueryClientProvider, onlineManager } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react-native';
import type { ReactNode } from 'react';

import { CLAVE_CONSULTA_FICHA, useFichaJugador } from '@/funciones/perfil/hooks/use-ficha-jugador';
import { obtenerFichaJugador, type FichaJugador } from '@/funciones/perfil/servicios/perfil';

jest.mock('@/compartido/servicios/cliente-supabase', () => ({
  supabaseConfigurado: () => true,
  obtenerClienteSupabase: jest.fn(),
}));

jest.mock('@/funciones/perfil/servicios/perfil', () => ({
  obtenerFichaJugador: jest.fn(),
}));

const obtenerFichaMock = obtenerFichaJugador as jest.Mock;

const fichaCacheada: FichaJugador = {
  perfil: {
    id: 'usuario-1',
    apodo: 'Lulu',
    avatar_url: null,
    biografia: 'Me gusta el rol',
    idiomas: ['es'],
    tipos_juego: ['rol'],
    nivel: 'principiante',
    modalidad: 'ambas',
    disponibilidad: ['viernes_tarde'],
    zona_aproximada: 'Madrid - Centro',
    rol_habitual: 'jugador',
    ambiente_buscado: ['risa_casual'],
    clase_dnd: 'bardo',
    radio_busqueda_km: 25,
    perfil_completo: true,
    creado_en: '2026-01-01',
    actualizado_en: '2026-01-01',
  },
  juegos: [],
  ubicacion: null,
  avatarVisibleUrl: null,
};

describe('useFichaJugador sin conexion', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    onlineManager.setOnline(true);
  });

  afterEach(() => {
    onlineManager.setOnline(true);
  });

  it('devuelve la ficha guardada en cache sin consultar al servidor cuando no hay red', async () => {
    onlineManager.setOnline(false);
    obtenerFichaMock.mockRejectedValue(new Error('sin red'));

    const cliente = new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 1000 * 60 * 5,
          gcTime: Infinity,
          networkMode: 'offlineFirst',
        },
      },
    });
    cliente.setQueryData([CLAVE_CONSULTA_FICHA, 'usuario-1'], fichaCacheada);

    const envoltura = ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={cliente}>{children}</QueryClientProvider>
    );

    const { result } = await renderHook(() => useFichaJugador('usuario-1'), {
      wrapper: envoltura,
    });

    await waitFor(() => expect(result.current.data).toEqual(fichaCacheada));
    expect(obtenerFichaMock).not.toHaveBeenCalled();
  });
});
