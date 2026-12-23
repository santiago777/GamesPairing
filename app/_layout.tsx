import {
  PermanentMarker_400Regular,
} from '@expo-google-fonts/permanent-marker';
import {
  SplineSansMono_600SemiBold,
} from '@expo-google-fonts/spline-sans-mono';
import {
  Truculenta_400Regular,
  Truculenta_500Medium,
  Truculenta_600SemiBold,
  Truculenta_700Bold,
} from '@expo-google-fonts/truculenta';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { useFonts } from 'expo-font';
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
import { colores, familiasFuente } from '@/compartido/tema';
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
  const perfilCompleto = useAlmacenAutenticacion((estado) => estado.perfilCompleto);
  const haySesion = sesion !== null;

  if (cargando) {
    return (
      <View style={estilos.cargando} accessibilityLabel={t('comun.cargando')}>
        <ActivityIndicator size="large" color={colores.primary} />
        <Text style={estilos.textoCargando}>{t('comun.cargando')}</Text>
      </View>
    );
  }

  return (
    <>
      <AvisoSinConexion />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colores.paper },
          headerTitleStyle: {
            fontFamily: familiasFuente.titulo,
            color: colores.ink,
          },
          headerTintColor: colores.ink,
          contentStyle: { backgroundColor: colores.paper },
        }}
      >
        <Stack.Protected guard={!haySesion}>
          <Stack.Screen name="iniciar-sesion" options={{ headerShown: false }} />
          <Stack.Screen name="registro" options={{ headerShown: false }} />
        </Stack.Protected>

        <Stack.Protected guard={haySesion && !registroCompleto}>
          <Stack.Screen name="consentimiento" options={{ headerShown: false }} />
        </Stack.Protected>

        <Stack.Protected guard={haySesion && registroCompleto && !perfilCompleto}>
          <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        </Stack.Protected>

        <Stack.Protected guard={haySesion && registroCompleto && perfilCompleto}>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen
            name="perfil"
            options={{ title: t('perfil.tituloFicha') }}
          />
          <Stack.Screen
            name="perfil/editar"
            options={{ title: t('perfil.editar.titulo') }}
          />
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
  const [fuentesCargadas, errorFuentes] = useFonts({
    PermanentMarker_400Regular,
    Truculenta_400Regular,
    Truculenta_500Medium,
    Truculenta_600SemiBold,
    Truculenta_700Bold,
    SplineSansMono_600SemiBold,
    ...MaterialCommunityIcons.font,
  });

  useEffect(() => {
    let activo = true;

    void inicializarIdioma(preferenciaIdioma).finally(() => {
      if (activo) {
        setIdiomaListo(true);
      }
    });

    return () => {
      activo = false;
    };
  }, [preferenciaIdioma]);

  const fuentesListas = fuentesCargadas || Boolean(errorFuentes);
  const listo = idiomaListo && fuentesListas;

  useEffect(() => {
    if (listo) {
      void SplashScreen.hideAsync();
    }
  }, [listo]);

  if (!listo) {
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
    backgroundColor: colores.paper,
  },
  textoCargando: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 15,
    color: colores.inkSuave,
  },
});
