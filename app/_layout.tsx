import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import * as SplashScreen from 'expo-splash-screen';
import { Stack } from 'expo-router/stack';
import { useEffect, useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AvisoSinConexion } from '@/compartido/componentes/aviso-sin-conexion';
import { useAlmacenAjustes } from '@/compartido/estado/almacen-ajustes';
import {
  clienteConsulta,
  configurarGestorConexionConsulta,
  persistidorConsulta,
} from '@/compartido/servicios/cliente-consulta';
import { useAlmacenAutenticacion } from '@/funciones/autenticacion/estado/almacen-autenticacion';
import { useInicializarAutenticacion } from '@/funciones/autenticacion/hooks/use-inicializar-autenticacion';
import { inicializarIdioma, instanciaI18n } from '@/i18n/configuracion';

void SplashScreen.preventAutoHideAsync();
configurarGestorConexionConsulta();

function NavegacionRaiz() {
  const { t } = useTranslation();
  useInicializarAutenticacion();

  const sesion = useAlmacenAutenticacion((estado) => estado.sesion);
  const cargando = useAlmacenAutenticacion((estado) => estado.cargando);
  const registroCompleto = useAlmacenAutenticacion((estado) => estado.registroCompleto);
  const haySesion = sesion !== null;

  if (cargando) {
    return (
      <View style={estilos.cargando} accessibilityLabel={t('comun.cargando')}>
        <ActivityIndicator size="large" color="#1D4ED8" />
        <Text style={estilos.textoCargando}>{t('comun.cargando')}</Text>
      </View>
    );
  }

  return (
    <>
      <AvisoSinConexion />
      <Stack>
        <Stack.Protected guard={!haySesion}>
          <Stack.Screen
            name="iniciar-sesion"
            options={{ headerShown: false }}
          />
          <Stack.Screen name="registro" options={{ headerShown: false }} />
        </Stack.Protected>

        <Stack.Protected guard={haySesion && !registroCompleto}>
          <Stack.Screen name="consentimiento" options={{ headerShown: false }} />
        </Stack.Protected>

        <Stack.Protected guard={haySesion && registroCompleto}>
          <Stack.Screen name="index" options={{ title: t('comun.nombreApp') }} />
          <Stack.Screen name="ajustes" options={{ title: t('ajustes.titulo') }} />
        </Stack.Protected>

        <Stack.Screen
          name="politica-privacidad"
          options={{ title: t('politicaPrivacidad.titulo') }}
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  const preferenciaIdioma = useAlmacenAjustes((estado) => estado.preferenciaIdioma);
  const [idiomaListo, setIdiomaListo] = useState(false);

  useEffect(() => {
    let activo = true;

    void inicializarIdioma(preferenciaIdioma).finally(() => {
      if (activo) {
        setIdiomaListo(true);
        void SplashScreen.hideAsync();
      }
    });

    return () => {
      activo = false;
    };
  }, [preferenciaIdioma]);

  if (!idiomaListo) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <I18nextProvider i18n={instanciaI18n}>
        <PersistQueryClientProvider
          client={clienteConsulta}
          persistOptions={{ persister: persistidorConsulta }}
        >
          <NavegacionRaiz />
        </PersistQueryClientProvider>
      </I18nextProvider>
    </SafeAreaProvider>
  );
}

const estilos = StyleSheet.create({
  cargando: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
  },
  textoCargando: {
    fontSize: 15,
    color: '#4B5563',
  },
});
