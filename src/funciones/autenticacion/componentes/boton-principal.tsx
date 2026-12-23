import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

import { colores, familiasFuente, radios, sombraSolida } from '@/compartido/tema';

interface PropsBotonPrincipal {
  titulo: string;
  onPress: () => void;
  cargando?: boolean;
  deshabilitado?: boolean;
  variante?: 'primario' | 'secundario';
  icono?: ComponentProps<typeof MaterialCommunityIcons>['name'];
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

export function BotonPrincipal({
  titulo,
  onPress,
  cargando = false,
  deshabilitado = false,
  variante = 'primario',
  icono,
  testID,
  style,
}: PropsBotonPrincipal) {
  const inactivo = deshabilitado || cargando;
  const esSecundario = variante === 'secundario';
  const colorTexto = esSecundario ? colores.ink : colores.onPrimary;

  return (
    <Pressable
      style={({ pressed }) => [
        estilos.boton,
        style,
        esSecundario ? estilos.botonSecundario : estilos.botonPrimario,
        inactivo ? estilos.botonInactivo : estilos.sombraBoton,
        pressed && !inactivo ? estilos.pulsado : null,
      ]}
      onPress={onPress}
      disabled={inactivo}
      accessibilityRole="button"
      accessibilityState={{ disabled: inactivo, busy: cargando }}
      testID={testID}
    >
      {cargando ? (
        <ActivityIndicator color={colorTexto} />
      ) : (
        <View style={estilos.contenido}>
          {icono ? <MaterialCommunityIcons name={icono} size={18} color={colorTexto} /> : null}
          <Text style={[estilos.texto, { color: colorTexto }]}>{titulo}</Text>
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
  },
  botonPrimario: {
    backgroundColor: colores.primary,
  },
  botonSecundario: {
    backgroundColor: colores.surface,
  },
  sombraBoton: sombraSolida(3),
  botonInactivo: {
    opacity: 0.55,
  },
  pulsado: {
    transform: [{ translateX: 2 }, { translateY: 2 }],
  },
  contenido: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  texto: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 16,
  },
});
