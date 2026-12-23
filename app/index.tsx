import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EncabezadoMarca } from '@/compartido/componentes/encabezado-marca';
import { Tarjeta } from '@/compartido/componentes/tarjeta';
import { colores, espaciado, familiasFuente } from '@/compartido/tema';
import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import { useAlmacenAutenticacion } from '@/funciones/autenticacion/estado/almacen-autenticacion';

export default function InicioScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const apodo = useAlmacenAutenticacion((estado) => estado.apodo);

  return (
    <SafeAreaView style={estilos.contenedor} edges={['top', 'bottom']}>
      <ScrollView contentContainerStyle={estilos.contenido}>
        <EncabezadoMarca subtitulo={t('autenticacion.marcaSubtitulo')} />

        <Tarjeta>
          <Text style={estilos.titulo}>{t('inicio.titulo')}</Text>
          <Text style={estilos.subtitulo}>{t('inicio.subtitulo')}</Text>
          <Text style={estilos.saludo}>
            {apodo ? t('inicio.saludo', { apodo }) : t('inicio.estadoBase')}
          </Text>
        </Tarjeta>

        <BotonPrincipal
          titulo={t('inicio.irAFicha')}
          onPress={() => router.push('/perfil')}
          icono="account-outline"
          testID="boton-ir-perfil"
        />
        <BotonPrincipal
          titulo={t('inicio.irAAjustes')}
          onPress={() => router.push('/ajustes')}
          variante="secundario"
          icono="cog-outline"
          testID="boton-ir-ajustes"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.paper,
  },
  contenido: {
    flexGrow: 1,
    padding: espaciado.lg,
    gap: espaciado.lg,
    justifyContent: 'center',
  },
  titulo: {
    fontFamily: familiasFuente.titulo,
    fontSize: 24,
    lineHeight: 30,
    color: colores.ink,
  },
  subtitulo: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 15,
    lineHeight: 21,
    color: colores.inkSuave,
  },
  saludo: {
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 14,
    color: colores.primary,
  },
});
