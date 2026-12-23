import * as Location from 'expo-location';

import {
  ErrorPerfil,
  redondearUbicacion,
  type UbicacionRedondeada,
} from '@/funciones/perfil/servicios/perfil';

/**
 * Solicita permiso de ubicacion en primer plano y devuelve solo coordenadas
 * redondeadas (2 decimales). Nunca se guarda la ubicacion exacta.
 */
export async function obtenerUbicacionAproximadaDispositivo(): Promise<UbicacionRedondeada> {
  const permiso = await Location.requestForegroundPermissionsAsync();
  if (!permiso.granted) {
    throw new ErrorPerfil('perfil.errores.permisoUbicacion');
  }

  try {
    const posicion = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Low,
    });
    return redondearUbicacion(posicion.coords.latitude, posicion.coords.longitude);
  } catch {
    throw new ErrorPerfil('perfil.errores.ubicacion');
  }
}
