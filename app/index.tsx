import { Link } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAlmacenAutenticacion } from '@/funciones/autenticacion/estado/almacen-autenticacion';

export default function InicioScreen() {
  const { t } = useTranslation();
  const apodo = useAlmacenAutenticacion((estado) => estado.apodo);

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.titulo}>{t('inicio.titulo')}</Text>
      <Text style={estilos.subtitulo}>{t('inicio.subtitulo')}</Text>
      <Text style={estilos.estado}>
        {apodo ? t('inicio.saludo', { apodo }) : t('inicio.estadoBase')}
      </Text>

      <Link href="/ajustes" asChild>
        <Pressable style={estilos.boton} accessibilityRole="button">
          <Text style={estilos.textoBoton}>{t('navegacion.ajustes')}</Text>
        </Pressable>
      </Link>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 16,
    color: '#4B5563',
    textAlign: 'center',
  },
  estado: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 8,
  },
  boton: {
    marginTop: 16,
    backgroundColor: '#1D4ED8',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  textoBoton: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
