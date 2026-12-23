import { StyleSheet, Text, TextInput, View, type KeyboardTypeOptions, type TextInputProps } from 'react-native';

import { colores, familiasFuente, radios } from '@/compartido/tema';

interface PropsCampoTexto {
  etiqueta: string;
  valor: string;
  onChangeText: (texto: string) => void;
  error?: string;
  ayuda?: string;
  placeholder?: string;
  seguro?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: TextInputProps['autoCapitalize'];
  autoComplete?: TextInputProps['autoComplete'];
  maxLength?: number;
  editable?: boolean;
  multiline?: boolean;
  testID?: string;
}

export function CampoTexto({
  etiqueta,
  valor,
  onChangeText,
  error,
  ayuda,
  placeholder,
  seguro = false,
  keyboardType = 'default',
  autoCapitalize = 'none',
  autoComplete,
  maxLength,
  editable = true,
  multiline = false,
  testID,
}: PropsCampoTexto) {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <TextInput
        style={[
          estilos.entrada,
          multiline ? estilos.entradaMultilinea : null,
          error ? estilos.entradaError : null,
        ]}
        value={valor}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colores.outline}
        secureTextEntry={seguro}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        autoComplete={autoComplete}
        maxLength={maxLength}
        editable={editable}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        accessibilityLabel={etiqueta}
        testID={testID}
      />
      {ayuda && !error ? <Text style={estilos.ayuda}>{ayuda}</Text> : null}
      {error ? (
        <Text style={estilos.error} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: 6,
  },
  etiqueta: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 14,
    color: colores.ink,
  },
  entrada: {
    borderWidth: 2,
    borderColor: colores.ink,
    borderRadius: radios.md,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontFamily: familiasFuente.cuerpo,
    fontSize: 16,
    color: colores.ink,
    backgroundColor: colores.surface,
  },
  entradaMultilinea: {
    minHeight: 110,
  },
  entradaError: {
    borderColor: colores.error,
  },
  ayuda: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 12,
    color: colores.inkSuave,
  },
  error: {
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 12,
    color: colores.error,
  },
});
