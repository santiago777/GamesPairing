import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Tarjeta } from '@/compartido/componentes/tarjeta';
import { colores, espaciado, familiasFuente, radios } from '@/compartido/tema';
import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import { useAlmacenAutenticacion } from '@/funciones/autenticacion/estado/almacen-autenticacion';
import {
  RADIO_DEFECTO_KM,
  type JuegoSeleccionado,
} from '@/funciones/perfil/constantes';
import { EncabezadoOnboarding } from '@/funciones/perfil/componentes/encabezado-onboarding';
import { Paso1Categorias } from '@/funciones/perfil/componentes/paso1-categorias';
import { Paso2ModalidadZona } from '@/funciones/perfil/componentes/paso2-modalidad-zona';
import { Paso3Estilo } from '@/funciones/perfil/componentes/paso3-estilo';
import { Paso4AvatarClase } from '@/funciones/perfil/componentes/paso4-avatar-clase';
import {
  guardarOnboarding,
  claveErrorPerfil,
  subirAvatarJugador,
  type UbicacionRedondeada,
} from '@/funciones/perfil/servicios/perfil';
import type { FotoElegida } from '@/funciones/perfil/servicios/fotos';
import { obtenerUbicacionAproximadaDispositivo } from '@/funciones/perfil/servicios/ubicacion';
import {
  anadirJuegoSinDuplicar,
  esquemaOnboarding,
  existeJuego,
  type DatosOnboarding,
} from '@/funciones/perfil/utilidades/validacion';
import type {
  AmbienteBusqueda,
  ClaseDnd,
  ModalidadJuego,
  RolHabitual,
  TipoJuego,
} from '@/compartido/tipos/base-datos';

const TOTAL_PASOS = 4;

const PASOS = [
  {
    titulo: 'perfil.onboarding.paso1.titulo',
    subtitulo: 'perfil.onboarding.paso1.subtitulo',
  },
  {
    titulo: 'perfil.onboarding.paso2.titulo',
    subtitulo: 'perfil.onboarding.paso2.subtitulo',
  },
  {
    titulo: 'perfil.onboarding.paso3.titulo',
    subtitulo: 'perfil.onboarding.paso3.subtitulo',
  },
  {
    titulo: 'perfil.onboarding.paso4.titulo',
    subtitulo: 'perfil.onboarding.paso4.subtitulo',
  },
] as const;

const CAMPOS_POR_PASO: Record<number, (keyof DatosOnboarding)[]> = {
  1: ['tiposJuego'],
  2: ['modalidad', 'zonaAproximada', 'radioBusquedaKm', 'disponibilidad'],
  3: ['rolHabitual', 'ambienteBuscado', 'biografia'],
  4: ['apodo', 'claseDnd'],
};

function quitarJuego<T extends { nombreJuego: string; tipo: string }>(
  lista: readonly T[],
  juego: { nombreJuego: string; tipo: string },
): T[] {
  const nombreNormalizado = juego.nombreJuego.trim().toLocaleLowerCase();
  return lista.filter(
    (elemento) =>
      !(
        elemento.tipo === juego.tipo &&
        elemento.nombreJuego.trim().toLocaleLowerCase() === nombreNormalizado
      ),
  );
}

export default function OnboardingScreen() {
  const { t } = useTranslation();
  const router = useRouter();

  const sesion = useAlmacenAutenticacion((estado) => estado.sesion);
  const apodoInicial = useAlmacenAutenticacion((estado) => estado.apodo);
  const establecerPerfilCompleto = useAlmacenAutenticacion(
    (estado) => estado.establecerPerfilCompleto,
  );
  const usuarioId = sesion?.user.id ?? null;

  const [paso, setPaso] = useState(1);
  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);
  const [uriAvatar, setUriAvatar] = useState<string | null>(null);
  const [subiendoFoto, setSubiendoFoto] = useState(false);
  const [ubicacion, setUbicacion] = useState<UbicacionRedondeada | null>(null);
  const [cargandoUbicacion, setCargandoUbicacion] = useState(false);

  const {
    control,
    setValue,
    getValues,
    trigger,
    handleSubmit,
    formState: { errors },
  } = useForm<DatosOnboarding>({
    resolver: zodResolver(esquemaOnboarding),
    defaultValues: {
      apodo: apodoInicial ?? '',
      biografia: '',
      zonaAproximada: '',
      tiposJuego: [],
      modalidad: 'ambas',
      disponibilidad: [],
      radioBusquedaKm: RADIO_DEFECTO_KM,
      rolHabitual: 'jugador',
      ambienteBuscado: [],
      claseDnd: 'maga_estratega',
      juegosTengo: [],
      juegosQuieroProbar: [],
    },
  });

  const valores = useWatch({ control }) as DatosOnboarding;
  const informacionPaso = PASOS[paso - 1] ?? PASOS[0];

  const guardarMutation = useMutation({
    mutationFn: (datos: DatosOnboarding) => {
      if (!usuarioId) {
        throw new Error('Sesion no disponible');
      }
      return guardarOnboarding(usuarioId, datos, ubicacion);
    },
    onSuccess: () => {
      establecerPerfilCompleto(true);
      router.replace('/');
    },
  });

  const irAlPaso = (siguiente: number) => {
    setErrorGeneral(null);
    setPaso(siguiente);
  };

  const avanzar = async () => {
    setErrorGeneral(null);
    const campos = CAMPOS_POR_PASO[paso];
    if (campos) {
      const valido = await trigger(campos);
      if (!valido) {
        return;
      }
    }
    if (paso < TOTAL_PASOS) {
      irAlPaso(paso + 1);
      return;
    }

    await handleSubmit(async (datos) => {
      try {
        await guardarMutation.mutateAsync(datos);
      } catch (error) {
        setErrorGeneral(claveErrorPerfil(error));
      }
    })();
  };

  const alternarTipo = (tipo: TipoJuego) => {
    const actuales = getValues('tiposJuego');
    const siguientes = actuales.includes(tipo)
      ? actuales.filter((valor) => valor !== tipo)
      : [...actuales, tipo];
    setValue('tiposJuego', siguientes, { shouldValidate: true });
  };

  const alternarJuegoTengo = (juego: JuegoSeleccionado) => {
    const actuales = getValues('juegosTengo');
    const siguientes = existeJuego(actuales, juego)
      ? quitarJuego(actuales, juego)
      : (anadirJuegoSinDuplicar(actuales, juego) as JuegoSeleccionado[]);
    setValue('juegosTengo', siguientes, { shouldValidate: true });
  };

  const alternarJuegoProbar = (juego: JuegoSeleccionado) => {
    const actuales = getValues('juegosQuieroProbar');
    const siguientes = existeJuego(actuales, juego)
      ? quitarJuego(actuales, juego)
      : (anadirJuegoSinDuplicar(actuales, juego) as JuegoSeleccionado[]);
    setValue('juegosQuieroProbar', siguientes, { shouldValidate: true });
  };

  const usarUbicacion = async () => {
    setErrorGeneral(null);
    setCargandoUbicacion(true);
    try {
      const resultado = await obtenerUbicacionAproximadaDispositivo();
      setUbicacion(resultado);
    } catch (error) {
      setErrorGeneral(claveErrorPerfil(error));
    } finally {
      setCargandoUbicacion(false);
    }
  };

  const seleccionarFoto = async (foto: FotoElegida) => {
    setErrorGeneral(null);
    if (!usuarioId) {
      setErrorGeneral('perfil.errores.guardar');
      return;
    }
    setSubiendoFoto(true);
    try {
      const resultado = await subirAvatarJugador(usuarioId, foto.uri, foto.mimeType);
      setUriAvatar(resultado.urlVisible ?? foto.uri);
    } catch (error) {
      setErrorGeneral(claveErrorPerfil(error));
    } finally {
      setSubiendoFoto(false);
    }
  };

  const mensajeError = (error?: { message?: string }): string | undefined =>
    error?.message ? t(error.message) : undefined;

  return (
    <SafeAreaView style={estilos.contenedor} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={estilos.contenedor}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={estilos.contenido}
          keyboardShouldPersistTaps="handled"
        >
          <EncabezadoOnboarding
            paso={paso}
            totalPasos={TOTAL_PASOS}
            titulo={t(informacionPaso.titulo)}
            subtitulo={t(informacionPaso.subtitulo)}
          />

          {errorGeneral ? (
            <Text style={estilos.errorGeneral} accessibilityRole="alert">
              {t(errorGeneral)}
            </Text>
          ) : null}

          <Tarjeta>
            {paso === 1 ? (
              <Paso1Categorias
                tiposJuego={valores.tiposJuego}
                juegosTengo={valores.juegosTengo}
                onToggleTipo={alternarTipo}
                onToggleJuego={alternarJuegoTengo}
                errorTiposJuego={mensajeError(errors.tiposJuego)}
              />
            ) : null}

            {paso === 2 ? (
              <Paso2ModalidadZona
                modalidad={valores.modalidad}
                zonaAproximada={valores.zonaAproximada}
                radioBusquedaKm={valores.radioBusquedaKm}
                disponibilidad={valores.disponibilidad}
                ubicacionLista={ubicacion !== null}
                cargandoUbicacion={cargandoUbicacion}
                errorModalidad={mensajeError(errors.modalidad)}
                errorZona={mensajeError(errors.zonaAproximada)}
                errorDisponibilidad={mensajeError(errors.disponibilidad)}
                onCambiarModalidad={(valor: ModalidadJuego) =>
                  setValue('modalidad', valor, { shouldValidate: true })
                }
                onCambiarZona={(valor) =>
                  setValue('zonaAproximada', valor, { shouldValidate: true })
                }
                onCambiarRadio={(valor) => setValue('radioBusquedaKm', valor)}
                onCambiarDisponibilidad={(valoresDisponibilidad) =>
                  setValue('disponibilidad', valoresDisponibilidad, {
                    shouldValidate: true,
                  })
                }
                onUsarUbicacion={() => {
                  void usarUbicacion();
                }}
              />
            ) : null}

            {paso === 3 ? (
              <Paso3Estilo
                rolHabitual={valores.rolHabitual}
                ambienteBuscado={valores.ambienteBuscado}
                biografia={valores.biografia}
                juegosQuieroProbar={valores.juegosQuieroProbar}
                errorRol={mensajeError(errors.rolHabitual)}
                errorAmbiente={mensajeError(errors.ambienteBuscado)}
                errorBiografia={mensajeError(errors.biografia)}
                onCambiarRol={(valor: RolHabitual) =>
                  setValue('rolHabitual', valor, { shouldValidate: true })
                }
                onCambiarAmbiente={(valoresAmbiente: AmbienteBusqueda[]) =>
                  setValue('ambienteBuscado', valoresAmbiente, { shouldValidate: true })
                }
                onCambiarBiografia={(valor) =>
                  setValue('biografia', valor, { shouldValidate: true })
                }
                onToggleJuegoProbar={alternarJuegoProbar}
              />
            ) : null}

            {paso === 4 ? (
              <>
                <Paso4AvatarClase
                  uriAvatar={uriAvatar}
                  subiendoFoto={subiendoFoto}
                  apodo={valores.apodo}
                  claseDnd={valores.claseDnd}
                  errorApodo={mensajeError(errors.apodo)}
                  errorClase={mensajeError(errors.claseDnd)}
                  onSeleccionarFoto={(foto) => {
                    void seleccionarFoto(foto);
                  }}
                  onErrorFoto={setErrorGeneral}
                  onCambiarApodo={(valor) =>
                    setValue('apodo', valor, { shouldValidate: true })
                  }
                  onCambiarClase={(valor: ClaseDnd) =>
                    setValue('claseDnd', valor, { shouldValidate: true })
                  }
                />
              </>
            ) : null}
          </Tarjeta>
        </ScrollView>

        <View style={estilos.pie}>
          {paso > 1 ? (
            <BotonPrincipal
              titulo={t('perfil.onboarding.atras')}
              onPress={() => irAlPaso(paso - 1)}
              variante="secundario"
              icono="arrow-left"
              deshabilitado={guardarMutation.isPending || subiendoFoto}
              style={estilos.botonAtras}
              testID="boton-atras"
            />
          ) : null}
          <BotonPrincipal
            titulo={
              guardarMutation.isPending
                ? t('perfil.onboarding.guardando')
                : paso === TOTAL_PASOS
                  ? t('perfil.onboarding.empezar')
                  : t('perfil.onboarding.siguiente')
            }
            onPress={() => {
              void avanzar();
            }}
            icono={paso === TOTAL_PASOS ? 'compass' : 'arrow-right'}
            cargando={guardarMutation.isPending}
            deshabilitado={subiendoFoto || cargandoUbicacion}
            style={estilos.botonSiguiente}
            testID="boton-siguiente"
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.paper,
  },
  contenido: {
    padding: espaciado.lg,
    paddingBottom: espaciado.seccion,
    gap: espaciado.lg,
  },
  errorGeneral: {
    backgroundColor: colores.errorContainer,
    borderColor: colores.error,
    borderWidth: 2,
    borderRadius: radios.base,
    padding: espaciado.md,
    color: colores.onErrorContainer,
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 13,
  },
  pie: {
    flexDirection: 'row',
    gap: espaciado.md,
    paddingHorizontal: espaciado.lg,
    paddingTop: espaciado.md,
    paddingBottom: espaciado.sm,
    backgroundColor: colores.paper,
  },
  botonAtras: {
    flex: 1,
  },
  botonSiguiente: {
    flex: 2,
  },
});
