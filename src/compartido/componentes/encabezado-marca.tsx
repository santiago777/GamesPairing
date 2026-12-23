import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { colores, familiasFuente, radios, sombraSolida } from '@/compartido/tema';

interface PropsEncabezadoMarca {
  subtitulo?: string;
  compacto?: boolean;
}

export function EncabezadoMarca({ subtitulo, compacto = false }: PropsEncabezadoMarca) {
  const { t } = useTranslation();

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.fila}>
        <View style={[estilos.logo, compacto ? estilos.logoCompacto : null]}>
          <MaterialCommunityIcons
            name="dice-d20"
            size={compacto ? 20 : 26}
            color={colores.onPrimary}
          />
        </View>
        <Text style={[estilos.nombre, compacto ? estilos.nombreCompacto : null]}>
          {t('comun.nombreApp').toUpperCase()}
        </Text>
      </View>
      {subtitulo ? <Text style={estilos.subtitulo}>{subtitulo}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    alignItems: 'center',
    gap: 6,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  logo: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colores.primary,
    borderWidth: 2,
    borderColor: colores.ink,
    alignItems: 'center',
    justifyContent: 'center',
    ...sombraSolida(2),
  },
  logoCompacto: {
    width: 36,
    height: 36,
    borderRadius: radios.full,
  },
  nombre: {
    fontFamily: familiasFuente.titulo,
    fontSize: 22,
    color: colores.ink,
    letterSpacing: 0.5,
  },
  nombreCompacto: {
    fontSize: 18,
  },
  subtitulo: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 14,
    color: colores.inkSuave,
    textAlign: 'center',
  },
});
