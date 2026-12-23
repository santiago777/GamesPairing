import { StyleSheet, View } from 'react-native';

import { colores, radios } from '@/compartido/tema';

interface PropsBarraProgreso {
  pasoActual: number;
  totalPasos: number;
}

export function BarraProgreso({ pasoActual, totalPasos }: PropsBarraProgreso) {
  return (
    <View style={estilos.fila} accessibilityRole="progressbar">
      {Array.from({ length: totalPasos }, (_, indice) => (
        <View
          key={indice}
          style={[estilos.segmento, indice < pasoActual ? estilos.segmentoActivo : null]}
        />
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    gap: 6,
  },
  segmento: {
    flex: 1,
    height: 6,
    borderRadius: radios.full,
    borderWidth: 1.5,
    borderColor: colores.ink,
    backgroundColor: colores.surface,
  },
  segmentoActivo: {
    backgroundColor: colores.primary,
  },
});
