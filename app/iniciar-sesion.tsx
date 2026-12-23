import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from 'expo-router';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EncabezadoMarca } from '@/compartido/componentes/encabezado-marca';
import { supabaseConfigurado } from '@/compartido/servicios/cliente-supabase';
import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import { BotonProveedor } from '@/funciones/autenticacion/componentes/boton-proveedor';
import { CampoTexto } from '@/funciones/autenticacion/componentes/campo-texto';
import { estilosAutenticacion } from '@/funciones/autenticacion/componentes/estilos-autenticacion';
import {
  claveErrorDesdeDesconocido,
  iniciarSesionConCorreo,
  iniciarSesionConProveedor,
  type ProveedorOAuth,
} from '@/funciones/autenticacion/servicios/autenticacion';
import {
  esquemaInicioSesion,
  type DatosInicioSesion,
} from '@/funciones/autenticacion/utilidades/validacion';

export default function IniciarSesionScreen() {
  const { t } = useTranslation();
  const [enviando, setEnviando] = useState(false);
  const [proveedorActivo, setProveedorActivo] = useState<ProveedorOAuth | null>(null);
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<DatosInicioSesion>({
    resolver: zodResolver(esquemaInicioSesion),
    defaultValues: { correo: '', password: '' },
  });

  const enviar = handleSubmit(async (datos) => {
    setErrorGeneral(null);
    if (!supabaseConfigurado()) {
      setErrorGeneral('autenticacion.errores.sinConfiguracion');
      return;
    }
    setEnviando(true);
    try {
      await iniciarSesionConCorreo(datos.correo, datos.password);
    } catch (error) {
      setErrorGeneral(claveErrorDesdeDesconocido(error));
    } finally {
      setEnviando(false);
    }
  });

  const entrarConProveedor = async (proveedor: ProveedorOAuth) => {
    setErrorGeneral(null);
    if (!supabaseConfigurado()) {
      setErrorGeneral('autenticacion.errores.sinConfiguracion');
      return;
    }
    setProveedorActivo(proveedor);
    try {
      await iniciarSesionConProveedor(proveedor);
    } catch (error) {
      setErrorGeneral(claveErrorDesdeDesconocido(error));
    } finally {
      setProveedorActivo(null);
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

          <View style={estilosAutenticacion.tarjeta}>
            <Text style={estilosAutenticacion.titulo}>
              {t('autenticacion.iniciarSesion.titulo')}
            </Text>

            {errorGeneral ? (
              <Text style={estilosAutenticacion.errorGeneral}>{t(errorGeneral)}</Text>
            ) : null}

            <Controller
              control={control}
              name="correo"
              render={({ field: { value, onChange } }) => (
                <CampoTexto
                  etiqueta={t('autenticacion.iniciarSesion.correo')}
                  valor={value}
                  onChangeText={onChange}
                  error={errors.correo?.message ? t(errors.correo.message) : undefined}
                  keyboardType="email-address"
                  autoComplete="email"
                  editable={!enviando && !proveedorActivo}
                  testID="campo-correo"
                />
              )}
            />

            <Controller
              control={control}
              name="password"
              render={({ field: { value, onChange } }) => (
                <CampoTexto
                  etiqueta={t('autenticacion.iniciarSesion.password')}
                  valor={value}
                  onChangeText={onChange}
                  error={errors.password?.message ? t(errors.password.message) : undefined}
                  seguro
                  autoComplete="current-password"
                  editable={!enviando && !proveedorActivo}
                  testID="campo-password"
                />
              )}
            />

            <BotonPrincipal
              titulo={
                enviando
                  ? t('autenticacion.iniciarSesion.entrando')
                  : t('autenticacion.iniciarSesion.entrar')
              }
              onPress={() => {
                void enviar();
              }}
              cargando={enviando}
              deshabilitado={Boolean(proveedorActivo)}
              testID="boton-entrar"
            />

          </View>

          <View style={estilosAutenticacion.separador}>
            <View style={estilosAutenticacion.linea} />
            <Text style={estilosAutenticacion.textoSeparador}>
              {t('autenticacion.iniciarSesion.oContinuaCon')}
            </Text>
            <View style={estilosAutenticacion.linea} />
          </View>

          <View style={estilos.proveedores}>
            <BotonProveedor
              titulo={t('autenticacion.proveedores.google')}
              onPress={() => {
                void entrarConProveedor('google');
              }}
              cargando={proveedorActivo === 'google'}
              deshabilitado={enviando || (proveedorActivo !== null && proveedorActivo !== 'google')}
              testID="boton-google"
            />
            <BotonProveedor
              titulo={t('autenticacion.proveedores.apple')}
              onPress={() => {
                void entrarConProveedor('apple');
              }}
              cargando={proveedorActivo === 'apple'}
              deshabilitado={enviando || (proveedorActivo !== null && proveedorActivo !== 'apple')}
              testID="boton-apple"
            />
          </View>

          <View style={estilosAutenticacion.pie}>
            <Text style={estilosAutenticacion.textoPie}>
              {t('autenticacion.iniciarSesion.sinCuenta')}
            </Text>
            <Link href="/registro" asChild>
              <Pressable accessibilityRole="link" testID="enlace-registro">
                <Text style={estilosAutenticacion.enlace}>
                  {t('autenticacion.iniciarSesion.crearCuenta')}
                </Text>
              </Pressable>
            </Link>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  proveedores: {
    gap: 10,
  },
});
