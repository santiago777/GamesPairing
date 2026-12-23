import * as ImagePicker from 'expo-image-picker';

import { ErrorPerfil } from '@/funciones/perfil/servicios/perfil';

export interface FotoElegida {
  uri: string;
  mimeType: string | null;
}

/**
 * Pide permiso y abre la galeria para elegir una foto de perfil cuadrada.
 * Devuelve null si el usuario cancela.
 */
export async function elegirFotoDeGaleria(): Promise<FotoElegida | null> {
  const permiso = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permiso.granted) {
    throw new ErrorPerfil('perfil.errores.permisoFotos');
  }

  const resultado = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
  });

  if (resultado.canceled) {
    return null;
  }

  const activo = resultado.assets[0];
  if (!activo) {
    return null;
  }

  return {
    uri: activo.uri,
    mimeType: activo.mimeType ?? null,
  };
}
