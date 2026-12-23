import { MaterialCommunityIcons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useTranslation } from 'react-i18next';

import { BarraProgreso } from '@/compartido/componentes/barra-progreso';
import { colores, espaciado, familiasFuente, radios, sombraSolida } from '@/compartido/tema';

interface PropsEncabezadoOnboarding {
  paso: number;
  totalPasos: number;
  titulo: string;
  subtitulo: string;
}

export function EncabezadoOnboarding({
  paso,
  totalPasos,
  titulo,
  subtitulo,
}: PropsEncabezadoOnboarding) {
  const { t } = useTranslation();

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.filaPaso}>
        <View style={estilos.logo}>
          <MaterialCommunityIcons name="dice-d20" size={20} color={colores.onPrimary} />
        </View>
        <Text style={estilos.textoPaso}>
          {t('perfil.onboarding.paso', { actual: paso, total: totalPasos })}
        </Text>
      </View>
      <BarraProgreso pasoActual={paso} totalPasos={totalPasos} />
      <View style={estilos.tituloBloque}>
        <Text style={estilos.titulo}>{titulo}</Text>
        <View style={estilos.subrayado} />
      </View>
      <Text style={estilos.subtitulo}>{subtitulo}</Text>
    </View>
  );
}

export type IconoMaterial = ComponentProps<typeof MaterialCommunityIcons>['name'];

export function TarjetaCategoria({
  titulo,
  descripcion,
  icono,
  seleccionada,
  fondo,
  onPress,
  testID,
}: {
  titulo: string;
  descripcion: string;
  icono: IconoMaterial;
  seleccionada: boolean;
  fondo: string;
  onPress: () => void;
  testID?: string;
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        estilos.categoria,
        { backgroundColor: seleccionada ? fondo : colores.surface },
        pressed ? estilos.categoriaPulsada : null,
      ]}
      onPress={onPress}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: seleccionada }}
      testID={testID}
    >
      <View style={estilos.categoriaIcono}>
        <MaterialCommunityIcons name={icono} size={22} color={colores.ink} />
      </View>
      <View style={estilos.categoriaTexto}>
        <Text style={estilos.categoriaTitulo}>{titulo}</Text>
        <Text style={estilos.categoriaDescripcion}>{descripcion}</Text>
      </View>
      <MaterialCommunityIcons
        name={seleccionada ? 'check-circle' : 'checkbox-blank-circle-outline'}
        size={22}
        color={seleccionada ? colores.primary : colores.outline}
      />
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: espaciado.md,
  },
  filaPaso: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.md,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: radios.full,
    backgroundColor: colores.primary,
    borderWidth: 2,
    borderColor: colores.ink,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoPaso: {
    fontFamily: familiasFuente.cuerpoSemiNegrita,
    fontSize: 15,
    color: colores.ink,
  },
  tituloBloque: {
    alignSelf: 'flex-start',
    gap: 4,
  },
  titulo: {
    fontFamily: familiasFuente.titulo,
    fontSize: 26,
    lineHeight: 32,
    color: colores.ink,
  },
  subrayado: {
    width: 120,
    height: 4,
    borderRadius: radios.full,
    backgroundColor: colores.primary,
  },
  subtitulo: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 14,
    lineHeight: 20,
    color: colores.inkSuave,
  },
  categoria: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.md,
    borderWidth: 2,
    borderColor: colores.ink,
    borderRadius: radios.lg,
    padding: espaciado.md,
    ...sombraSolida(3),
  },
  categoriaPulsada: {
    transform: [{ translateX: 2 }, { translateY: 2 }],
  },
  categoriaIcono: {
    width: 46,
    height: 46,
    borderRadius: radios.md,
    borderWidth: 2,
    borderColor: colores.ink,
    backgroundColor: colores.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoriaTexto: {
    flex: 1,
    gap: 2,
  },
  categoriaTitulo: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 15,
    color: colores.ink,
  },
  categoriaDescripcion: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 12,
    color: colores.inkSuave,
  },
});
