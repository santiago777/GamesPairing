import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colores, familiasFuente, radios } from '@/compartido/tema';
import type { TipoJuego } from '@/compartido/tipos/base-datos';

const FONDO_POR_TIPO: Record<TipoJuego, string> = {
  mesa: colores.tagMesa,
  rol: colores.tagRol,
  tcg: colores.tagTcg,
};

interface PropsChipJuego {
  nombre: string;
  tipo: TipoJuego;
  etiquetaTipo: string;
  etiquetaQuitar?: string;
  onQuitar?: () => void;
  testID?: string;
}

export function ChipJuego({
  nombre,
  tipo,
  etiquetaTipo,
  etiquetaQuitar,
  onQuitar,
  testID,
}: PropsChipJuego) {
  const contenido = (
    <>
      <Text style={estilos.texto}>{`${etiquetaTipo} · ${nombre}`}</Text>
      {onQuitar ? (
        <MaterialCommunityIcons name="close" size={16} color={colores.ink} />
      ) : null}
    </>
  );

  if (onQuitar) {
    return (
      <Pressable
        style={({ pressed }) => [
          estilos.chip,
          { backgroundColor: FONDO_POR_TIPO[tipo] },
          pressed ? estilos.pulsado : null,
        ]}
        onPress={onQuitar}
        accessibilityRole="button"
        accessibilityLabel={etiquetaQuitar}
        testID={testID}
      >
        {contenido}
      </Pressable>
    );
  }

  return (
    <View style={[estilos.chip, { backgroundColor: FONDO_POR_TIPO[tipo] }]} testID={testID}>
      {contenido}
    </View>
  );
}

const estilos = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 2,
    borderColor: colores.ink,
    borderRadius: radios.full,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  pulsado: {
    transform: [{ translateX: 1 }, { translateY: 1 }],
  },
  texto: {
    fontFamily: familiasFuente.cuerpoSemiNegrita,
    fontSize: 13,
    color: colores.ink,
  },
});
