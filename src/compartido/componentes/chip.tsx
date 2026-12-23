import { Pressable, StyleSheet, Text } from 'react-native';

import { colores, familiasFuente, radios, sombraSolida } from '@/compartido/tema';

interface PropsChip {
  etiqueta: string;
  seleccionado?: boolean;
  onPress?: () => void;
  fondo?: string;
  deshabilitado?: boolean;
  conSombra?: boolean;
  testID?: string;
}

export function Chip({
  etiqueta,
  seleccionado = false,
  onPress,
  fondo = colores.surfaceSuave,
  deshabilitado = false,
  conSombra = false,
  testID,
}: PropsChip) {
  return (
    <Pressable
      style={({ pressed }) => [
        estilos.chip,
        { backgroundColor: seleccionado ? colores.primary : fondo },
        conSombra ? sombraSolida(2) : null,
        pressed && !deshabilitado ? estilos.pulsado : null,
        deshabilitado ? estilos.deshabilitado : null,
      ]}
      onPress={onPress}
      disabled={deshabilitado || !onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityState={{ selected: seleccionado, disabled: deshabilitado }}
      testID={testID}
    >
      <Text style={[estilos.texto, seleccionado ? estilos.textoSeleccionado : null]}>
        {etiqueta}
      </Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  chip: {
    borderWidth: 2,
    borderColor: colores.ink,
    borderRadius: radios.full,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  pulsado: {
    transform: [{ translateX: 1 }, { translateY: 1 }],
  },
  deshabilitado: {
    opacity: 0.55,
  },
  texto: {
    fontFamily: familiasFuente.cuerpoSemiNegrita,
    fontSize: 13,
    color: colores.ink,
  },
  textoSeleccionado: {
    color: colores.onPrimary,
  },
});
