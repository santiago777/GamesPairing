import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Tarjeta } from '@/compartido/componentes/tarjeta';
import { colores, espaciado, familiasFuente } from '@/compartido/tema';

const SECCIONES = [
  { titulo: 'responsableTitulo', texto: 'responsableTexto' },
  { titulo: 'datosTitulo', texto: 'datosTexto' },
  { titulo: 'finalidadTitulo', texto: 'finalidadTexto' },
  { titulo: 'baseTitulo', texto: 'baseTexto' },
  { titulo: 'conservacionTitulo', texto: 'conservacionTexto' },
  { titulo: 'derechosTitulo', texto: 'derechosTexto' },
  { titulo: 'seguridadTitulo', texto: 'seguridadTexto' },
  { titulo: 'contactoTitulo', texto: 'contactoTexto' },
] as const;

export default function PoliticaPrivacidadScreen() {
  const { t } = useTranslation();

  return (
    <ScrollView contentContainerStyle={estilos.contenido}>
      <Text style={estilos.actualizado}>{t('politicaPrivacidad.actualizado')}</Text>
      <Text style={estilos.intro}>{t('politicaPrivacidad.intro')}</Text>

      {SECCIONES.map((seccion) => (
        <Tarjeta key={seccion.titulo} style={estilos.tarjeta}>
          <View style={estilos.seccion}>
            <Text style={estilos.tituloSeccion}>
              {t(`politicaPrivacidad.secciones.${seccion.titulo}`)}
            </Text>
            <Text style={estilos.textoSeccion}>
              {t(`politicaPrivacidad.secciones.${seccion.texto}`)}
            </Text>
          </View>
        </Tarjeta>
      ))}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  contenido: {
    padding: espaciado.lg,
    gap: espaciado.md,
    backgroundColor: colores.paper,
    paddingBottom: espaciado.seccion,
  },
  actualizado: {
    fontFamily: familiasFuente.mono,
    fontSize: 11,
    color: colores.inkSuave,
  },
  intro: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 15,
    lineHeight: 22,
    color: colores.ink,
  },
  tarjeta: {
    padding: espaciado.lg,
  },
  seccion: {
    gap: espaciado.xs,
  },
  tituloSeccion: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 16,
    color: colores.ink,
  },
  textoSeccion: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 14,
    lineHeight: 20,
    color: colores.inkSuave,
  },
});
