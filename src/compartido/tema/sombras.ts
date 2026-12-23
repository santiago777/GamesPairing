import { Platform, type ViewStyle } from 'react-native';

import { colores } from '@/compartido/tema/colores';

/**
 * Sombra solida sin difuminar del sistema de diseno.
 * En Android se usa elevation y en iOS shadowRadius 0; en ambos casos el color es tinta.
 */
export function sombraSolida(desplazamiento: 2 | 3 = 3): ViewStyle {
  if (Platform.OS === 'android') {
    return {
      shadowColor: colores.ink,
      elevation: desplazamiento === 3 ? 4 : 2,
    };
  }

  return {
    shadowColor: colores.ink,
    shadowOffset: { width: desplazamiento, height: desplazamiento },
    shadowOpacity: 1,
    shadowRadius: 0,
  };
}

export const duracionesMovimiento = {
  cambioEstado: 120,
  entradaTarjeta: 240,
  salidaTarjeta: 180,
} as const;
