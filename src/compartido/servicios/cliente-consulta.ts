import AsyncStorage from '@react-native-async-storage/async-storage';
import NetInfo from '@react-native-community/netinfo';
import { createAsyncStoragePersister } from '@tanstack/query-async-storage-persister';
import { QueryClient, onlineManager } from '@tanstack/react-query';

const UN_DIA_MS = 1000 * 60 * 60 * 24;
const CINCO_MINUTOS_MS = 1000 * 60 * 5;

export function configurarGestorConexionConsulta(): void {
  onlineManager.setEventListener((establecerEnLinea) => {
    return NetInfo.addEventListener((estado) => {
      establecerEnLinea(Boolean(estado.isConnected ?? true));
    });
  });
}

export const clienteConsulta = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: CINCO_MINUTOS_MS,
      gcTime: UN_DIA_MS,
      retry: 2,
      networkMode: 'offlineFirst',
    },
    mutations: {
      networkMode: 'online',
    },
  },
});

export const persistidorConsulta = createAsyncStoragePersister({
  storage: AsyncStorage,
  key: 'gamespairing-cache-consulta',
});
