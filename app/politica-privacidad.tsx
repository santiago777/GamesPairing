import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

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
        <View key={seccion.titulo} style={estilos.seccion}>
          <Text style={estilos.tituloSeccion}>
            {t(`politicaPrivacidad.secciones.${seccion.titulo}`)}
          </Text>
          <Text style={estilos.textoSeccion}>
            {t(`politicaPrivacidad.secciones.${seccion.texto}`)}
          </Text>
        </View>
      ))}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  contenido: {
    padding: 20,
    gap: 16,
    backgroundColor: '#FFFFFF',
  },
  actualizado: {
    fontSize: 12,
    color: '#6B7280',
  },
  intro: {
    fontSize: 15,
    lineHeight: 22,
    color: '#1F2937',
  },
  seccion: {
    gap: 4,
  },
  tituloSeccion: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
  },
  textoSeccion: {
    fontSize: 14,
    lineHeight: 20,
    color: '#374151',
  },
});
