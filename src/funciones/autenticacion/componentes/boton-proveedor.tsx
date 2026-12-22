import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

interface PropsBotonProveedor {
  titulo: string;
  onPress: () => void;
  cargando?: boolean;
  deshabilitado?: boolean;
  testID?: string;
}

export function BotonProveedor({
  titulo,
  onPress,
  cargando = false,
  deshabilitado = false,
  testID,
}: PropsBotonProveedor) {
  const inactivo = deshabilitado || cargando;

  return (
    <Pressable
      style={[estilos.boton, inactivo ? estilos.botonInactivo : null]}
      onPress={onPress}
      disabled={inactivo}
      accessibilityRole="button"
      accessibilityState={{ disabled: inactivo, busy: cargando }}
      testID={testID}
    >
      {cargando ? (
        <ActivityIndicator color="#111827" />
      ) : (
        <Text style={estilos.texto}>{titulo}</Text>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    borderRadius: 10,
    paddingVertical: 13,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 48,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#F9FAFB',
  },
  botonInactivo: {
    opacity: 0.55,
  },
  texto: {
    color: '#111827',
    fontSize: 15,
    fontWeight: '600',
  },
});
