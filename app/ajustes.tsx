import { Link } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import {
  cerrarSesion,
  claveErrorDesdeDesconocido,
} from '@/funciones/autenticacion/servicios/autenticacion';
import { useAlmacenAjustes } from '@/compartido/estado/almacen-ajustes';
import type { PreferenciaIdioma } from '@/i18n/configuracion';

interface OpcionIdioma {
  valor: PreferenciaIdioma;
  claveEtiqueta: 'ajustes.idiomaAutomatico' | 'ajustes.idiomaEspanol' | 'ajustes.idiomaIngles';
}

const OPCIONES_IDIOMA: readonly OpcionIdioma[] = [
  { valor: 'automatico', claveEtiqueta: 'ajustes.idiomaAutomatico' },
  { valor: 'es', claveEtiqueta: 'ajustes.idiomaEspanol' },
  { valor: 'en', claveEtiqueta: 'ajustes.idiomaIngles' },
];

export default function AjustesScreen() {
  const { t } = useTranslation();
  const preferenciaIdioma = useAlmacenAjustes((estado) => estado.preferenciaIdioma);
  const establecerPreferenciaIdioma = useAlmacenAjustes(
    (estado) => estado.establecerPreferenciaIdioma,
  );
  const [cerrandoSesion, setCerrandoSesion] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);

  const salir = async () => {
    setErrorGeneral(null);
    setCerrandoSesion(true);
    try {
      await cerrarSesion();
    } catch (error) {
      setErrorGeneral(claveErrorDesdeDesconocido(error));
    } finally {
      setCerrandoSesion(false);
    }
  };

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.seccion}>{t('ajustes.idioma')}</Text>
      <View style={estilos.listaOpciones}>
        {OPCIONES_IDIOMA.map((opcion) => {
          const seleccionada = preferenciaIdioma === opcion.valor;
          return (
            <Pressable
              key={opcion.valor}
              style={[estilos.opcion, seleccionada ? estilos.opcionActiva : null]}
              onPress={() => {
                void establecerPreferenciaIdioma(opcion.valor);
              }}
              accessibilityRole="radio"
              accessibilityState={{ selected: seleccionada }}
            >
              <Text style={[estilos.textoOpcion, seleccionada ? estilos.textoOpcionActiva : null]}>
                {t(opcion.claveEtiqueta)}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={estilos.seccion}>{t('ajustes.cuenta')}</Text>
      {errorGeneral ? (
        <Text style={estilos.error} accessibilityRole="alert">
          {t(errorGeneral)}
        </Text>
      ) : null}

      <Link href="/politica-privacidad" asChild>
        <Pressable accessibilityRole="link" testID="enlace-politica-ajustes">
          <Text style={estilos.enlace}>{t('ajustes.politicaPrivacidad')}</Text>
        </Pressable>
      </Link>

      <BotonPrincipal
        titulo={
          cerrandoSesion ? t('ajustes.cerrandoSesion') : t('ajustes.cerrarSesion')
        }
        onPress={() => {
          void salir();
        }}
        variante="secundario"
        cargando={cerrandoSesion}
        testID="boton-cerrar-sesion-ajustes"
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFFFF',
    gap: 12,
  },
  seccion: {
    fontSize: 16,
    fontWeight: '700',
    color: '#111827',
    marginTop: 8,
  },
  listaOpciones: {
    gap: 10,
  },
  opcion: {
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D1D5DB',
    backgroundColor: '#F9FAFB',
  },
  opcionActiva: {
    borderColor: '#1D4ED8',
    backgroundColor: '#EFF6FF',
  },
  textoOpcion: {
    fontSize: 15,
    color: '#1F2937',
  },
  textoOpcionActiva: {
    color: '#1D4ED8',
    fontWeight: '600',
  },
  enlace: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1D4ED8',
    paddingVertical: 6,
  },
  error: {
    fontSize: 13,
    color: '#DC2626',
  },
});
