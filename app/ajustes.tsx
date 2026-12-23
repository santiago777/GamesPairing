import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useQueryClient } from '@tanstack/react-query';
import { Link } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { Tarjeta } from '@/compartido/componentes/tarjeta';
import { useAlmacenAjustes } from '@/compartido/estado/almacen-ajustes';
import { colores, espaciado, familiasFuente, radios, sombraSolida } from '@/compartido/tema';
import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import {
  cerrarSesion,
  claveErrorDesdeDesconocido,
} from '@/funciones/autenticacion/servicios/autenticacion';
import {
  claveErrorPerfil,
  eliminarCuentaUsuario,
} from '@/funciones/perfil/servicios/perfil';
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
  const queryClient = useQueryClient();
  const preferenciaIdioma = useAlmacenAjustes((estado) => estado.preferenciaIdioma);
  const establecerPreferenciaIdioma = useAlmacenAjustes(
    (estado) => estado.establecerPreferenciaIdioma,
  );
  const [cerrandoSesion, setCerrandoSesion] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);
  const [confirmandoBorrado, setConfirmandoBorrado] = useState(false);
  const [eliminando, setEliminando] = useState(false);

  const salir = async () => {
    setErrorGeneral(null);
    setCerrandoSesion(true);
    try {
      await cerrarSesion();
      // Evita dejar la ficha en cache persistente tras cerrar sesion.
      queryClient.clear();
    } catch (error) {
      setErrorGeneral(claveErrorDesdeDesconocido(error));
    } finally {
      setCerrandoSesion(false);
    }
  };

  const borrarCuenta = async () => {
    setErrorGeneral(null);
    setEliminando(true);
    try {
      await eliminarCuentaUsuario();
      queryClient.clear();
    } catch (error) {
      setErrorGeneral(claveErrorPerfil(error));
      setConfirmandoBorrado(false);
    } finally {
      setEliminando(false);
    }
  };

  const ocupado = cerrandoSesion || eliminando;

  return (
    <ScrollView contentContainerStyle={estilos.contenido}>
      <Tarjeta>
        <Text style={estilos.seccion}>{t('ajustes.idioma')}</Text>
        <View style={estilos.listaOpciones}>
          {OPCIONES_IDIOMA.map((opcion) => {
            const seleccionada = preferenciaIdioma === opcion.valor;
            return (
              <Pressable
                key={opcion.valor}
                style={({ pressed }) => [
                  estilos.opcion,
                  seleccionada ? estilos.opcionActiva : null,
                  pressed ? estilos.opcionPulsada : null,
                ]}
                onPress={() => {
                  void establecerPreferenciaIdioma(opcion.valor);
                }}
                accessibilityRole="radio"
                accessibilityState={{ selected: seleccionada }}
                testID={`idioma-${opcion.valor}`}
              >
                <Text
                  style={[estilos.textoOpcion, seleccionada ? estilos.textoOpcionActiva : null]}
                >
                  {t(opcion.claveEtiqueta)}
                </Text>
                {seleccionada ? (
                  <MaterialCommunityIcons
                    name="check-circle"
                    size={20}
                    color={colores.onPrimary}
                  />
                ) : null}
              </Pressable>
            );
          })}
        </View>
      </Tarjeta>

      <Tarjeta>
        <Text style={estilos.seccion}>{t('ajustes.cuenta')}</Text>
        {errorGeneral ? (
          <Text style={estilos.error} accessibilityRole="alert">
            {t(errorGeneral)}
          </Text>
        ) : null}

        <Link href="/politica-privacidad" asChild>
          <Pressable
            accessibilityRole="link"
            testID="enlace-politica-ajustes"
            style={estilos.enlaceFila}
          >
            <Text style={estilos.enlace}>{t('ajustes.politicaPrivacidad')}</Text>
            <MaterialCommunityIcons name="chevron-right" size={20} color={colores.ink} />
          </Pressable>
        </Link>

        <BotonPrincipal
          titulo={cerrandoSesion ? t('ajustes.cerrandoSesion') : t('ajustes.cerrarSesion')}
          onPress={() => {
            void salir();
          }}
          icono="logout"
          variante="secundario"
          cargando={cerrandoSesion}
          deshabilitado={eliminando}
          testID="boton-cerrar-sesion-ajustes"
        />
      </Tarjeta>

      <Tarjeta style={estilos.tarjetaPeligro}>
        <Text style={estilos.seccion}>{t('ajustes.eliminarCuenta')}</Text>
        <Text style={estilos.textoPeligro}>{t('ajustes.eliminarCuentaExplicacion')}</Text>

        {!confirmandoBorrado ? (
          <BotonPrincipal
            titulo={t('ajustes.eliminarCuenta')}
            onPress={() => setConfirmandoBorrado(true)}
            icono="trash-can-outline"
            variante="secundario"
            deshabilitado={ocupado}
            testID="boton-eliminar-cuenta"
          />
        ) : (
          <View style={estilos.confirmacion}>
            <Text style={estilos.textoConfirmacion}>
              {t('ajustes.eliminarCuentaConfirmar')}
            </Text>
            <BotonPrincipal
              titulo={eliminando ? t('ajustes.eliminandoCuenta') : t('ajustes.eliminarCuentaSi')}
              onPress={() => {
                void borrarCuenta();
              }}
              icono="trash-can-outline"
              cargando={eliminando}
              deshabilitado={cerrandoSesion}
              testID="boton-confirmar-eliminar-cuenta"
            />
            <BotonPrincipal
              titulo={t('ajustes.eliminarCuentaCancelar')}
              onPress={() => setConfirmandoBorrado(false)}
              variante="secundario"
              deshabilitado={eliminando}
              testID="boton-cancelar-eliminar-cuenta"
            />
          </View>
        )}
      </Tarjeta>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  contenido: {
    padding: espaciado.lg,
    gap: espaciado.lg,
    backgroundColor: colores.paper,
    paddingBottom: espaciado.seccion,
  },
  tarjetaPeligro: {
    borderColor: colores.error,
  },
  seccion: {
    fontFamily: familiasFuente.titulo,
    fontSize: 18,
    color: colores.ink,
  },
  listaOpciones: {
    gap: espaciado.sm,
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: radios.full,
    borderWidth: 2,
    borderColor: colores.ink,
    backgroundColor: colores.surface,
  },
  opcionActiva: {
    backgroundColor: colores.primary,
  },
  opcionPulsada: {
    transform: [{ translateX: 1 }, { translateY: 1 }],
  },
  textoOpcion: {
    fontFamily: familiasFuente.cuerpoSemiNegrita,
    fontSize: 14,
    color: colores.ink,
  },
  textoOpcionActiva: {
    color: colores.onPrimary,
  },
  enlaceFila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 2,
    borderColor: colores.ink,
    borderRadius: radios.base,
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: colores.surfaceSuave,
  },
  enlace: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 14,
    color: colores.ink,
  },
  error: {
    backgroundColor: colores.errorContainer,
    borderColor: colores.error,
    borderWidth: 2,
    borderRadius: radios.base,
    padding: espaciado.md,
    color: colores.onErrorContainer,
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 13,
  },
  textoPeligro: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 13,
    lineHeight: 19,
    color: colores.inkSuave,
  },
  confirmacion: {
    gap: espaciado.sm,
    borderWidth: 2,
    borderColor: colores.error,
    borderRadius: radios.base,
    padding: espaciado.md,
    backgroundColor: colores.surfaceSuave,
    ...sombraSolida(2),
  },
  textoConfirmacion: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 14,
    color: colores.error,
    textAlign: 'center',
  },
});
