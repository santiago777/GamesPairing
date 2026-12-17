import NetInfo from '@react-native-community/netinfo';
import { useEffect, useState } from 'react';

export interface EstadoConexion {
  estaConectado: boolean;
}

/**
 * Observa el estado de conectividad del dispositivo para mostrar avisos offline.
 */
export function useEstadoConexion(): EstadoConexion {
  const [estaConectado, setEstaConectado] = useState(true);

  useEffect(() => {
    let activo = true;

    void NetInfo.fetch().then((estado) => {
      if (activo) {
        setEstaConectado(estado.isConnected ?? true);
      }
    });

    const desuscribir = NetInfo.addEventListener((estado) => {
      setEstaConectado(estado.isConnected ?? true);
    });

    return () => {
      activo = false;
      desuscribir();
    };
  }, []);

  return { estaConectado };
}
