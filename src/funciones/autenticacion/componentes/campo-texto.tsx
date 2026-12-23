import { StyleSheet, Text, TextInput, View, type KeyboardTypeOptions, type TextInputProps } from 'react-native';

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
  testID,
}: PropsCampoTexto) {
  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <TextInput
        style={[estilos.entrada, error ? estilos.entradaError : null]}
        value={valor}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        secureTextEntry={seguro}
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        autoCorrect={false}
        autoComplete={autoComplete}
        maxLength={maxLength}
        editable={editable}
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
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  entrada: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#FFFFFF',
  },
  entradaError: {
    borderColor: '#DC2626',
  },
  ayuda: {
    fontSize: 12,
    color: '#6B7280',
  },
  error: {
    fontSize: 12,
    color: '#DC2626',
  },
});
