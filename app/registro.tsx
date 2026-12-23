import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EncabezadoMarca } from '@/compartido/componentes/encabezado-marca';
import { supabaseConfigurado } from '@/compartido/servicios/cliente-supabase';
import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import { CampoTexto } from '@/funciones/autenticacion/componentes/campo-texto';
import { estilosAutenticacion } from '@/funciones/autenticacion/componentes/estilos-autenticacion';
import { useAlmacenAutenticacion } from '@/funciones/autenticacion/estado/almacen-autenticacion';
import {
  claveErrorDesdeDesconocido,
  registrarseConCorreo,
} from '@/funciones/autenticacion/servicios/autenticacion';
import {
  esquemaRegistro,
  type DatosRegistro,
  formatearFechaEntrada,
} from '@/funciones/autenticacion/utilidades/validacion';

export default function RegistroScreen() {
  const { t } = useTranslation();
  const router = useRouter();
  const guardarDatosPendientes = useAlmacenAutenticacion((estado) => estado.guardarDatosPendientes);
  const [enviando, setEnviando] = useState(false);
  const [correoEnviado, setCorreoEnviado] = useState(false);
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<DatosRegistro>({
    resolver: zodResolver(esquemaRegistro),
    defaultValues: {
      apodo: '',
      correo: '',
      password: '',
      confirmarPassword: '',
      fechaNacimiento: '',
    },
  });

  const enviar = handleSubmit(async (datos) => {
    setErrorGeneral(null);
    if (!supabaseConfigurado()) {
      setErrorGeneral('autenticacion.errores.sinConfiguracion');
      return;
    }
    setEnviando(true);
    guardarDatosPendientes({
      apodo: datos.apodo.trim(),
      fechaNacimiento: datos.fechaNacimiento,
    });
    try {
      const resultado = await registrarseConCorreo(datos.correo, datos.password);
      if (!resultado.sesion) {
        setCorreoEnviado(true);
      }
    } catch (error) {
      guardarDatosPendientes(null);
      setErrorGeneral(claveErrorDesdeDesconocido(error));
    } finally {
      setEnviando(false);
    }
  });

  if (correoEnviado) {
    return (
      <SafeAreaView style={estilosAutenticacion.contenedor}>
        <View style={estilosAutenticacion.contenido}>
          <EncabezadoMarca subtitulo={t('autenticacion.marcaSubtitulo')} />
          <View style={estilosAutenticacion.tarjeta}>
            <Text style={estilosAutenticacion.titulo}>
              {t('autenticacion.registro.correoEnviadoTitulo')}
            </Text>
            <Text style={estilosAutenticacion.subtitulo}>
              {t('autenticacion.registro.correoEnviadoTexto')}
            </Text>
            <BotonPrincipal
              titulo={t('autenticacion.registro.irAIniciarSesion')}
              onPress={() => router.replace('/iniciar-sesion')}
              testID="boton-ir-iniciar-sesion"
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }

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

          <View style={estilosAutenticacion.tarjeta}>
            <Text style={estilosAutenticacion.titulo}>
              {t('autenticacion.registro.titulo')}
            </Text>
            <Text style={estilosAutenticacion.subtitulo}>
              {t('autenticacion.registro.subtitulo')}
            </Text>

            {errorGeneral ? (
              <Text style={estilosAutenticacion.errorGeneral}>{t(errorGeneral)}</Text>
            ) : null}

            <Controller
              control={control}
              name="apodo"
              render={({ field: { value, onChange } }) => (
                <CampoTexto
                  etiqueta={t('autenticacion.registro.apodo')}
                  valor={value}
                  onChangeText={onChange}
                  error={errors.apodo?.message ? t(errors.apodo.message) : undefined}
                  maxLength={30}
                  autoCapitalize="words"
                  editable={!enviando}
                  testID="campo-apodo"
                />
              )}
            />

            <Controller
              control={control}
              name="correo"
              render={({ field: { value, onChange } }) => (
                <CampoTexto
                  etiqueta={t('autenticacion.registro.correo')}
                  valor={value}
                  onChangeText={onChange}
                  error={errors.correo?.message ? t(errors.correo.message) : undefined}
                  keyboardType="email-address"
                  autoComplete="email"
                  editable={!enviando}
                  testID="campo-correo"
                />
              )}
            />

            <Controller
              control={control}
              name="fechaNacimiento"
              render={({ field: { value, onChange } }) => (
                <CampoTexto
                  etiqueta={t('autenticacion.registro.fechaNacimiento')}
                  valor={value}
                  onChangeText={(texto) => onChange(formatearFechaEntrada(texto))}
                  placeholder={t('autenticacion.registro.fechaPlaceholder')}
                  ayuda={t('autenticacion.registro.fechaAyuda')}
                  error={
                    errors.fechaNacimiento?.message ? t(errors.fechaNacimiento.message) : undefined
                  }
                  keyboardType="number-pad"
                  maxLength={10}
                  editable={!enviando}
                  testID="campo-fecha-nacimiento"
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { value, onChange } }) => (
                <CampoTexto
                  etiqueta={t('autenticacion.registro.password')}
                  valor={value}
                  onChangeText={onChange}
                  error={errors.password?.message ? t(errors.password.message) : undefined}
                  seguro
                  autoComplete="new-password"
                  editable={!enviando}
                  testID="campo-password"
                />
              )}
            />

            <Controller
              control={control}
              name="confirmarPassword"
              render={({ field: { value, onChange } }) => (
                <CampoTexto
                  etiqueta={t('autenticacion.registro.confirmarPassword')}
                  valor={value}
                  onChangeText={onChange}
                  error={
                    errors.confirmarPassword?.message
                      ? t(errors.confirmarPassword.message)
                      : undefined
                  }
                  seguro
                  autoComplete="new-password"
                  editable={!enviando}
                  testID="campo-confirmar-password"
                />
              )}
            />

            <BotonPrincipal
              titulo={
                enviando
                  ? t('autenticacion.registro.creandoCuenta')
                  : t('autenticacion.registro.crearCuenta')
              }
              onPress={() => {
                void enviar();
              }}
              cargando={enviando}
              testID="boton-crear-cuenta"
            />

          </View>

          <View style={estilosAutenticacion.pie}>
            <Text style={estilosAutenticacion.textoPie}>
              {t('autenticacion.registro.yaTienesCuenta')}
            </Text>
            <Link href="/iniciar-sesion" asChild>
              <Pressable accessibilityRole="link" testID="enlace-iniciar-sesion">
                <Text style={estilosAutenticacion.enlace}>
                  {t('autenticacion.registro.iniciarSesion')}
                </Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
