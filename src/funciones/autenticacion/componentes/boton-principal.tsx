import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

interface PropsBotonPrincipal {
  titulo: string;
  onPress: () => void;
  cargando?: boolean;
  deshabilitado?: boolean;
  variante?: 'primario' | 'secundario';
  testID?: string;
}

export function BotonPrincipal({
  titulo,
  onPress,
  cargando = false,
  deshabilitado = false,
  variante = 'primario',
  testID,
}: PropsBotonPrincipal) {
  const inactivo = deshabilitado || cargando;
  const esSecundario = variante === 'secundario';

  return (
    <Pressable
      style={[
        estilos.boton,
        esSecundario ? estilos.botonSecundario : estilos.botonPrimario,
        inactivo ? estilos.botonInactivo : null,
      ]}
      onPress={onPress}
      disabled={inactivo}
      accessibilityRole="button"
      accessibilityState={{ disabled: inactivo, busy: cargando }}
      testID={testID}
    >
      {cargando ? (
        <ActivityIndicator color={esSecundario ? '#1D4ED8' : '#FFFFFF'} />
      ) : (
        <Text style={[estilos.texto, esSecundario ? estilos.textoSecundario : null]}>
          {titulo}
        </Text>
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
  },
  botonPrimario: {
    backgroundColor: '#1D4ED8',
  },
  botonSecundario: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#1D4ED8',
  },
  botonInactivo: {
    opacity: 0.55,
  },
  texto: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  textoSecundario: {
    color: '#1D4ED8',
  },
});
