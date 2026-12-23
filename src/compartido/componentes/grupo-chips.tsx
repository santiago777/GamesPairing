import { StyleSheet, View } from 'react-native';

import { Chip } from '@/compartido/componentes/chip';
import { espaciado } from '@/compartido/tema';

export interface OpcionChip<T extends string> {
  valor: T;
  etiqueta: string;
  fondo?: string;
}

interface PropsGrupoChips<T extends string> {
  opciones: readonly OpcionChip<T>[];
  seleccionUnica?: T;
  seleccionMultiple?: readonly T[];
  onSeleccionUnica?: (valor: T) => void;
  onSeleccionMultiple?: (valores: T[]) => void;
  deshabilitado?: boolean;
  testIDPrefijo?: string;
}

export function GrupoChips<T extends string>({
  opciones,
  seleccionUnica,
  seleccionMultiple = [],
  onSeleccionUnica,
  onSeleccionMultiple,
  deshabilitado = false,
  testIDPrefijo,
}: PropsGrupoChips<T>) {
  return (
    <View style={estilos.fila}>
      {opciones.map((opcion) => {
        const seleccionado = onSeleccionUnica
          ? seleccionUnica === opcion.valor
          : seleccionMultiple.includes(opcion.valor);

        const alternar = () => {
          if (onSeleccionUnica) {
            onSeleccionUnica(opcion.valor);
            return;
          }
          if (onSeleccionMultiple) {
            const siguiente = seleccionMultiple.includes(opcion.valor)
              ? seleccionMultiple.filter((valor) => valor !== opcion.valor)
              : [...seleccionMultiple, opcion.valor];
            onSeleccionMultiple(siguiente);
          }
        };

        return (
          <Chip
            key={opcion.valor}
            etiqueta={opcion.etiqueta}
            seleccionado={seleccionado}
            onPress={alternar}
            fondo={opcion.fondo}
            deshabilitado={deshabilitado}
            testID={testIDPrefijo ? `${testIDPrefijo}-${opcion.valor}` : undefined}
          />
        );
      })}
    </View>
  );
}

const estilos = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaciado.sm,
  },
});
