import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EncabezadoMarca } from '@/compartido/componentes/encabezado-marca';
import { colores, familiasFuente, radios } from '@/compartido/tema';
import { supabaseConfigurado } from '@/compartido/servicios/cliente-supabase';
import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import { CampoTexto } from '@/funciones/autenticacion/componentes/campo-texto';
import { estilosAutenticacion } from '@/funciones/autenticacion/componentes/estilos-autenticacion';
import { useAlmacenAutenticacion } from '@/funciones/autenticacion/estado/almacen-autenticacion';
import {
  cerrarSesion,
  claveErrorDesdeDesconocido,
  guardarRegistroInicial,
} from '@/funciones/autenticacion/servicios/autenticacion';
import {
  esquemaConsentimiento,
  type DatosConsentimiento,
  formatearFechaEntrada,
} from '@/funciones/autenticacion/utilidades/validacion';

export default function ConsentimientoScreen() {
  const { t } = useTranslation();
  const sesion = useAlmacenAutenticacion((estado) => estado.sesion);
  const datosPendientes = useAlmacenAutenticacion((estado) => estado.datosPendientes);
  const guardarDatosPendientes = useAlmacenAutenticacion((estado) => estado.guardarDatosPendientes);
  const establecerRegistro = useAlmacenAutenticacion((estado) => estado.establecerRegistro);

  const [guardando, setGuardando] = useState(false);
  const [saliendo, setSaliendo] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<DatosConsentimiento>({
    resolver: zodResolver(esquemaConsentimiento),
    defaultValues: {
      apodo: datosPendientes?.apodo ?? '',
      fechaNacimiento: datosPendientes?.fechaNacimiento ?? '',
      aceptaConsentimiento: false,
    },
  });

  const aceptaConsentimiento = useWatch({
    control,
    name: 'aceptaConsentimiento',
    defaultValue: false,
  });

  const enviar = handleSubmit(async (datos) => {
    setErrorGeneral(null);
    if (!supabaseConfigurado()) {
      setErrorGeneral('autenticacion.errores.sinConfiguracion');
      return;
    }
    const usuarioId = sesion?.user.id;
    if (!usuarioId) {
      setErrorGeneral('autenticacion.consentimiento.errorSesion');
      return;
    }

    setGuardando(true);
    try {
      await guardarRegistroInicial({
        usuarioId,
        apodo: datos.apodo,
        fechaNacimiento: datos.fechaNacimiento,
      });
      guardarDatosPendientes(null);
      establecerRegistro(true, datos.apodo.trim());
    } catch (error) {
      setErrorGeneral(claveErrorDesdeDesconocido(error));
    } finally {
      setGuardando(false);
    }
  });

  const salir = async () => {
    setErrorGeneral(null);
    setSaliendo(true);
    try {
      await cerrarSesion();
    } catch (error) {
      setErrorGeneral(claveErrorDesdeDesconocido(error));
    } finally {
      setSaliendo(false);
    }
  };

  return (
    <SafeAreaView style={estilosAutenticacion.contenedor}>
      <KeyboardAvoidingView
        style={estilosAutenticacion.contenedor}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={estilosAutenticacion.contenido}
          keyboardShouldPersistTaps="handled"
        >
          <EncabezadoMarca subtitulo={t('autenticacion.marcaSubtitulo')} />

          <View style={estilos.tarjeta}>
            <Text style={estilosAutenticacion.titulo}>
              {t('autenticacion.consentimiento.titulo')}
            </Text>
            <Text style={estilosAutenticacion.subtitulo}>
              {t('autenticacion.consentimiento.subtitulo')}
            </Text>

            {errorGeneral ? (
              <Text style={estilosAutenticacion.errorGeneral}>{t(errorGeneral)}</Text>
            ) : null}

            <Controller
              control={control}
              name="apodo"
              render={({ field: { value, onChange } }) => (
                <CampoTexto
                  etiqueta={t('autenticacion.consentimiento.apodo')}
                  valor={value}
                  onChangeText={onChange}
                  error={errors.apodo?.message ? t(errors.apodo.message) : undefined}
                  maxLength={30}
                  autoCapitalize="words"
                  editable={!guardando}
                  testID="campo-apodo"
                />
              )}
            />

            <Controller
              control={control}
              name="fechaNacimiento"
              render={({ field: { value, onChange } }) => (
                <CampoTexto
                  etiqueta={t('autenticacion.consentimiento.fechaNacimiento')}
                  valor={value}
                  onChangeText={(texto) => onChange(formatearFechaEntrada(texto))}
                  placeholder={t('autenticacion.consentimiento.fechaPlaceholder')}
                  ayuda={t('autenticacion.consentimiento.fechaAyuda')}
                  error={
                    errors.fechaNacimiento?.message ? t(errors.fechaNacimiento.message) : undefined
                  }
                  keyboardType="number-pad"
                  maxLength={10}
                  editable={!guardando}
                  testID="campo-fecha-nacimiento"
                />
              )}
            />

            <Text style={estilos.textoConsentimiento}>
              {t('autenticacion.consentimiento.textoConsentimiento')}
            </Text>

            <Link href="/politica-privacidad" asChild>
              <Pressable accessibilityRole="link" testID="enlace-politica-privacidad">
                <Text style={estilosAutenticacion.enlace}>
                  {t('autenticacion.consentimiento.leerPolitica')}
                </Text>
              </Pressable>
            </Link>

            <Pressable
              style={estilos.filaCheckbox}
              onPress={() => setValue('aceptaConsentimiento', !aceptaConsentimiento, { shouldValidate: true })}
              accessibilityRole="checkbox"
              accessibilityState={{ checked: aceptaConsentimiento }}
              testID="checkbox-consentimiento"
            >
              <View style={[estilos.caja, aceptaConsentimiento ? estilos.cajaMarcada : null]}>
                {aceptaConsentimiento ? <Text style={estilos.marca}>✓</Text> : null}
              </View>
              <Text style={estilos.textoCheckbox}>{t('autenticacion.consentimiento.acepto')}</Text>
            </Pressable>

            {errors.aceptaConsentimiento?.message ? (
              <Text style={estilos.error} accessibilityRole="alert">
                {t(errors.aceptaConsentimiento.message)}
              </Text>
            ) : null}

            <BotonPrincipal
              titulo={
                guardando
                  ? t('autenticacion.consentimiento.guardando')
                  : t('autenticacion.consentimiento.aceptarYContinuar')
              }
              onPress={() => {
                void enviar();
              }}
              cargando={guardando}
              deshabilitado={saliendo}
              testID="boton-aceptar-consentimiento"
            />

            <BotonPrincipal
              titulo={t('autenticacion.consentimiento.cerrarSesion')}
              onPress={() => {
                void salir();
              }}
              variante="secundario"
              cargando={saliendo}
              deshabilitado={guardando}
              testID="boton-cerrar-sesion"
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    backgroundColor: colores.surface,
    borderWidth: 2,
    borderColor: colores.ink,
    borderRadius: radios.lg,
    padding: 16,
    gap: 14,
  },
  textoConsentimiento: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 14,
    lineHeight: 20,
    color: colores.ink,
  },
  filaCheckbox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  caja: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colores.ink,
    backgroundColor: colores.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  cajaMarcada: {
    backgroundColor: colores.primary,
  },
  marca: {
    color: colores.onPrimary,
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 14,
  },
  textoCheckbox: {
    flex: 1,
    fontFamily: familiasFuente.cuerpo,
    fontSize: 14,
    lineHeight: 20,
    color: colores.ink,
  },
  error: {
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 12,
    color: colores.error,
  },
});
