import type { ReactNode } from 'react';
import { StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';

import { colores, radios, sombraSolida } from '@/compartido/tema';

interface PropsTarjeta {
  children: ReactNode;
  style?: StyleProp<ViewStyle>;
  sombra?: boolean;
  testID?: string;
}

export function Tarjeta({ children, style, sombra = true, testID }: PropsTarjeta) {
  return (
    <View style={[estilos.tarjeta, sombra ? sombraSolida(3) : null, style]} testID={testID}>
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: colores.surface,
    borderWidth: 2,
    borderColor: colores.ink,
    borderRadius: radios.lg,
    padding: 16,
    gap: 12,
  },
});
