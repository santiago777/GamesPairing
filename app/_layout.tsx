import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import * as SplashScreen from 'expo-splash-screen';
import { Stack } from 'expo-router/stack';
import { useEffect, useState } from 'react';
import { I18nextProvider, useTranslation } from 'react-i18next';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AvisoSinConexion } from '@/compartido/componentes/aviso-sin-conexion';
import { useAlmacenAjustes } from '@/compartido/estado/almacen-ajustes';
import {
  clienteConsulta,
  configurarGestorConexionConsulta,
  persistidorConsulta,
} from '@/compartido/servicios/cliente-consulta';
import { inicializarIdioma, instanciaI18n } from '@/i18n/configuracion';

void SplashScreen.preventAutoHideAsync();
configurarGestorConexionConsulta();

function NavegacionRaiz() {
  const { t } = useTranslation();

  return (
    <>
      <AvisoSinConexion />
      <Stack>
        <Stack.Screen name="index" options={{ title: t('comun.nombreApp') }} />
        <Stack.Screen name="ajustes" options={{ title: t('ajustes.titulo') }} />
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
