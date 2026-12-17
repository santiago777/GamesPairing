import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { useEstadoConexion } from '@/compartido/hooks/use-estado-conexion';

export function AvisoSinConexion() {
  const { estaConectado } = useEstadoConexion();
  const { t } = useTranslation();

  if (estaConectado) {
    return null;
  }

  return (
    <View style={estilos.contenedor} accessible accessibilityRole="alert">
      <Text style={estilos.texto}>{t('comun.sinConexion')}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    backgroundColor: '#92400E',
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  texto: {
    color: '#FEF3C7',
    fontSize: 13,
    fontWeight: '600',
    textAlign: 'center',
  },
});
