import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colores, familiasFuente, radios, sombraSolida } from '@/compartido/tema';

interface PropsBotonProveedor {
  titulo: string;
  onPress: () => void;
  cargando?: boolean;
  deshabilitado?: boolean;
  icono?: ComponentProps<typeof MaterialCommunityIcons>['name'];
  testID?: string;
}

export function BotonProveedor({
  titulo,
  onPress,
  cargando = false,
  deshabilitado = false,
  icono = 'google',
  testID,
}: PropsBotonProveedor) {
  const inactivo = deshabilitado || cargando;

  return (
    <Pressable
      style={({ pressed }) => [
        estilos.boton,
        inactivo ? estilos.botonInactivo : sombraSolida(2),
        pressed && !inactivo ? estilos.pulsado : null,
      ]}
      onPress={onPress}
      disabled={inactivo}
      accessibilityRole="button"
      accessibilityState={{ disabled: inactivo, busy: cargando }}
      testID={testID}
    >
      {cargando ? (
        <ActivityIndicator color={colores.ink} />
      ) : (
        <View style={estilos.contenido}>
          <MaterialCommunityIcons name={icono} size={18} color={colores.ink} />
          <Text style={estilos.texto}>{titulo}</Text>
        </View>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    borderRadius: radios.full,
    paddingVertical: 13,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 50,
    borderWidth: 2,
    borderColor: colores.ink,
    backgroundColor: colores.surface,
  },
  botonInactivo: {
    opacity: 0.55,
  },
  pulsado: {
    transform: [{ translateX: 1 }, { translateY: 1 }],
  },
  contenido: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  texto: {
    fontFamily: familiasFuente.cuerpoSemiNegrita,
    color: colores.ink,
    fontSize: 15,
  },
});
