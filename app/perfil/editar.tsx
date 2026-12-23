import { zodResolver } from '@hookform/resolvers/zod';
import Slider from '@react-native-community/slider';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { useTranslation } from 'react-i18next';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { GrupoChips } from '@/compartido/componentes/grupo-chips';
import { Tarjeta } from '@/compartido/componentes/tarjeta';
import { colores, espaciado, familiasFuente, radios } from '@/compartido/tema';
import type { ListaJuego, TipoJuego } from '@/compartido/tipos/base-datos';
import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import { CampoTexto } from '@/funciones/autenticacion/componentes/campo-texto';
import { useAlmacenAutenticacion } from '@/funciones/autenticacion/estado/almacen-autenticacion';
import {
  AMBIENTES_BUSCADOS,
  CLASES_DND,
  DISPONIBILIDADES,
  LISTAS_JUEGO,
  MAX_BIOGRAFIA,
  MODALIDADES,
  NIVELES,
  RADIO_MAX_KM,
  RADIO_MIN_KM,
  ROLES_HABITUALES,
  TIPOS_JUEGO,
  type Disponibilidad,
  type JuegoSeleccionado,
} from '@/funciones/perfil/constantes';
import { ChipJuego } from '@/funciones/perfil/componentes/chip-juego';
import { SelectorAvatar } from '@/funciones/perfil/componentes/selector-avatar';
import {
  CLAVE_CONSULTA_FICHA,
  useFichaJugador,
} from '@/funciones/perfil/hooks/use-ficha-jugador';
import {
  claveErrorPerfil,
  guardarFichaJugador,
  subirAvatarJugador,
  type FichaJugador,
} from '@/funciones/perfil/servicios/perfil';
import type { FotoElegida } from '@/funciones/perfil/servicios/fotos';
import {
  esquemaEditarPerfil,
  esquemaNuevoJuego,
  existeJuego,
  quitarJuegoDeLista,
  type DatosEditarPerfil,
} from '@/funciones/perfil/utilidades/validacion';

const DISPONIBILIDADES_VALIDAS: readonly string[] = DISPONIBILIDADES;

function crearDatosIniciales(data: FichaJugador): DatosEditarPerfil {
  const perfil = data.perfil;
  const disponibilidad = perfil.disponibilidad.filter((valor): valor is Disponibilidad =>
    DISPONIBILIDADES_VALIDAS.includes(valor),
  );
  return {
    apodo: perfil.apodo,
    biografia: perfil.biografia ?? '',
    zonaAproximada: perfil.zona_aproximada ?? '',
    tiposJuego: perfil.tipos_juego,
    modalidad: perfil.modalidad,
    disponibilidad,
    radioBusquedaKm: perfil.radio_busqueda_km,
    rolHabitual: perfil.rol_habitual ?? 'jugador',
    ambienteBuscado: perfil.ambiente_buscado,
    claseDnd: perfil.clase_dnd ?? 'maga_estratega',
    nivel: perfil.nivel,
    juegosTengo: data.juegos
      .filter((juego) => juego.lista === 'tengo')
      .map((juego) => ({ nombreJuego: juego.nombre_juego, tipo: juego.tipo })),
    juegosQuieroProbar: data.juegos
      .filter((juego) => juego.lista === 'quiero_probar')
      .map((juego) => ({ nombreJuego: juego.nombre_juego, tipo: juego.tipo })),
  };
}

export default function EditarPerfilScreen() {
  const { t } = useTranslation();
  const usuarioId = useAlmacenAutenticacion((estado) => estado.sesion?.user.id ?? null);
  const { data, isLoading, isError, refetch } = useFichaJugador(usuarioId);

  if ((!data && isLoading) || (!data && !isError && usuarioId !== null)) {
    return (
      <View style={estilos.centro}>
        <ActivityIndicator size="large" color={colores.primary} />
        <Text style={estilos.textoCargando}>{t('perfil.cargando')}</Text>
      </View>
    );
  }

  if (isError || !data || !usuarioId) {
    return (
      <View style={estilos.centro}>
        <Text style={estilos.textoError}>{t('perfil.errorCargar')}</Text>
        <BotonPrincipal
          titulo={t('comun.reintentar')}
          onPress={() => {
            void refetch();
          }}
          testID="boton-reintentar-editar"
        />
      </View>
    );
  }

  return <FormularioEdicion data={data} usuarioId={usuarioId} />;
}

function FormularioEdicion({
  data,
  usuarioId,
}: {
  data: FichaJugador;
  usuarioId: string;
}) {
  const { t } = useTranslation();
  const router = useRouter();
  const queryClient = useQueryClient();

  const [errorGeneral, setErrorGeneral] = useState<string | null>(null);
  const [uriAvatar, setUriAvatar] = useState<string | null>(data.avatarVisibleUrl);
  const [subiendoFoto, setSubiendoFoto] = useState(false);
  const [nombreNuevo, setNombreNuevo] = useState('');
  const [tipoNuevo, setTipoNuevo] = useState<TipoJuego>('mesa');
  const [listaNueva, setListaNueva] = useState<ListaJuego>('tengo');
  const [errorJuego, setErrorJuego] = useState<string | null>(null);

  const {
    control,
    setValue,
    getValues,
    handleSubmit,
    formState: { errors },
  } = useForm<DatosEditarPerfil>({
    resolver: zodResolver(esquemaEditarPerfil),
    defaultValues: crearDatosIniciales(data),
  });

  const guardarMutation = useMutation({
    mutationFn: (datos: DatosEditarPerfil) =>
      guardarFichaJugador(usuarioId, datos),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [CLAVE_CONSULTA_FICHA, usuarioId],
      });
      router.back();
    },
  });

  const valores = useWatch({ control }) as DatosEditarPerfil;

  const guardar = handleSubmit(async (datos) => {
    setErrorGeneral(null);
    try {
      await guardarMutation.mutateAsync(datos);
    } catch (error) {
      setErrorGeneral(claveErrorPerfil(error));
    }
  });

  const seleccionarFoto = async (foto: FotoElegida) => {
    setErrorGeneral(null);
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

  const quitarJuego = (
    campo: 'juegosTengo' | 'juegosQuieroProbar',
    juego: JuegoSeleccionado,
  ) => {
    const actuales = getValues(campo);
    setValue(campo, quitarJuegoDeLista(actuales, juego), { shouldValidate: true });
  };

  const anadirJuego = () => {
    setErrorJuego(null);
    const resultado = esquemaNuevoJuego.safeParse({
      nombreJuego: nombreNuevo,
      tipo: tipoNuevo,
    });
    if (!resultado.success) {
      const primerError = resultado.error.issues[0]?.message;
      setErrorJuego(primerError ?? 'perfil.errores.juegoNombre');
      return;
    }

    const campo = listaNueva === 'tengo' ? 'juegosTengo' : 'juegosQuieroProbar';
    const actuales = getValues(campo);
    if (existeJuego(actuales, resultado.data)) {
      setErrorJuego('perfil.errores.juegoDuplicado');
      return;
    }

    setValue(campo, [...actuales, resultado.data], { shouldValidate: true });
    setNombreNuevo('');
  };

  const mensajeError = (error?: { message?: string }): string | undefined =>
    error?.message ? t(error.message) : undefined;

  return (
    <KeyboardAvoidingView
      style={estilos.contenedor}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={estilos.contenido}
        keyboardShouldPersistTaps="handled"
      >
        {errorGeneral ? (
          <Text style={estilos.errorGeneral} accessibilityRole="alert">
            {t(errorGeneral)}
          </Text>
        ) : null}

        <Tarjeta>
          <Text style={estilos.tituloTarjeta}>{t('perfil.editar.retrato')}</Text>
          <Text style={estilos.ayuda}>{t('perfil.editar.retratoAyuda')}</Text>
          <SelectorAvatar
            uri={uriAvatar}
            etiquetaSubir={t('perfil.editar.cambiarFoto')}
            subiendo={subiendoFoto}
            deshabilitado={guardarMutation.isPending}
            onSeleccionar={(foto) => {
              void seleccionarFoto(foto);
            }}
            onError={setErrorGeneral}
          />

          <CampoTexto
            etiqueta={t('perfil.editar.apodo')}
            valor={valores.apodo}
            onChangeText={(valor) => setValue('apodo', valor, { shouldValidate: true })}
            error={mensajeError(errors.apodo)}
            maxLength={30}
            autoCapitalize="words"
            testID="campo-apodo"
          />

          <CampoTexto
            etiqueta={t('perfil.editar.zona')}
            valor={valores.zonaAproximada}
            onChangeText={(valor) =>
              setValue('zonaAproximada', valor, { shouldValidate: true })
            }
            placeholder={t('perfil.editar.zonaPlaceholder')}
            error={mensajeError(errors.zonaAproximada)}
            maxLength={80}
            autoCapitalize="words"
            testID="campo-zona"
          />

          <View style={estilos.bloque}>
            <View style={estilos.filaContador}>
              <Text style={estilos.etiqueta}>{t('perfil.editar.biografia')}</Text>
              <Text style={estilos.contador}>
                {t('perfil.editar.contador', {
                  actual: valores.biografia.length,
                  max: MAX_BIOGRAFIA,
                })}
              </Text>
            </View>
            <CampoTexto
              etiqueta={t('perfil.editar.biografia')}
              valor={valores.biografia}
              onChangeText={(valor) => setValue('biografia', valor, { shouldValidate: true })}
              placeholder={t('perfil.editar.biografiaPlaceholder')}
              error={mensajeError(errors.biografia)}
              multiline
              maxLength={MAX_BIOGRAFIA}
              autoCapitalize="sentences"
              testID="campo-biografia"
            />
          </View>
        </Tarjeta>

        <Tarjeta>
          <Text style={estilos.tituloTarjeta}>{t('perfil.editar.modalidad')}</Text>
          <GrupoChips
            opciones={MODALIDADES.map((valor) => ({
              valor,
              etiqueta: t(`perfil.modalidad.${valor}`),
            }))}
            seleccionUnica={valores.modalidad}
            onSeleccionUnica={(valor) =>
              setValue('modalidad', valor, { shouldValidate: true })
            }
            testIDPrefijo="modalidad"
          />

          <Text style={estilos.etiqueta}>{t('perfil.editar.nivel')}</Text>
          <GrupoChips
            opciones={NIVELES.map((valor) => ({
              valor,
              etiqueta: t(`perfil.nivel.${valor}`),
            }))}
            seleccionUnica={valores.nivel}
            onSeleccionUnica={(valor) => setValue('nivel', valor)}
            testIDPrefijo="nivel"
          />

          <Text style={estilos.etiqueta}>{t('perfil.editar.disponibilidad')}</Text>
          <GrupoChips
            opciones={DISPONIBILIDADES.map((valor) => ({
              valor,
              etiqueta: t(`perfil.disponibilidad.${valor}`),
            }))}
            seleccionMultiple={valores.disponibilidad}
            onSeleccionMultiple={(seleccion) =>
              setValue('disponibilidad', seleccion, { shouldValidate: true })
            }
            testIDPrefijo="disponibilidad"
          />
          {errors.disponibilidad ? (
            <Text style={estilos.error} accessibilityRole="alert">
              {t(errors.disponibilidad.message ?? 'perfil.errores.disponibilidad')}
            </Text>
          ) : null}

          <View style={estilos.bloque}>
            <View style={estilos.filaContador}>
              <Text style={estilos.etiqueta}>{t('perfil.editar.radio')}</Text>
              <Text style={estilos.valorRadio}>
                {t('perfil.km', { valor: valores.radioBusquedaKm })}
              </Text>
            </View>
            <Slider
              style={estilos.slider}
              minimumValue={RADIO_MIN_KM}
              maximumValue={RADIO_MAX_KM}
              step={1}
              value={valores.radioBusquedaKm}
              onValueChange={(valor) => setValue('radioBusquedaKm', Math.round(valor))}
              minimumTrackTintColor={colores.primary}
              maximumTrackTintColor={colores.outlineVariante}
              thumbTintColor={colores.primary}
              testID="slider-radio"
            />
            <View style={estilos.filaContador}>
              <Text style={estilos.limite}>{t('perfil.km', { valor: RADIO_MIN_KM })}</Text>
              <Text style={estilos.limite}>{t('perfil.km', { valor: RADIO_MAX_KM })}</Text>
            </View>
          </View>
        </Tarjeta>

        <Tarjeta>
          <Text style={estilos.tituloTarjeta}>{t('perfil.editar.rol')}</Text>
          <GrupoChips
            opciones={ROLES_HABITUALES.map((valor) => ({
              valor,
              etiqueta: t(`perfil.rol.${valor}`),
            }))}
            seleccionUnica={valores.rolHabitual}
            onSeleccionUnica={(valor) =>
              setValue('rolHabitual', valor, { shouldValidate: true })
            }
            testIDPrefijo="rol"
          />

          <Text style={estilos.etiqueta}>{t('perfil.editar.ambiente')}</Text>
          <GrupoChips
            opciones={AMBIENTES_BUSCADOS.map((valor) => ({
              valor,
              etiqueta: t(`perfil.ambiente.${valor}`),
            }))}
            seleccionMultiple={valores.ambienteBuscado}
            onSeleccionMultiple={(seleccion) =>
              setValue('ambienteBuscado', seleccion, { shouldValidate: true })
            }
            testIDPrefijo="ambiente"
          />
          {errors.ambienteBuscado ? (
            <Text style={estilos.error} accessibilityRole="alert">
              {t(errors.ambienteBuscado.message ?? 'perfil.errores.ambiente')}
            </Text>
          ) : null}

          <Text style={estilos.etiqueta}>{t('perfil.editar.clase')}</Text>
          <GrupoChips
            opciones={CLASES_DND.map((valor) => ({
              valor,
              etiqueta: t(`perfil.clase.${valor}`),
            }))}
            seleccionUnica={valores.claseDnd}
            onSeleccionUnica={(valor) =>
              setValue('claseDnd', valor, { shouldValidate: true })
            }
            testIDPrefijo="clase"
          />
        </Tarjeta>

        <Tarjeta>
          <Text style={estilos.tituloTarjeta}>{t('perfil.editar.juegosTengo')}</Text>
          <GrupoChips
            opciones={TIPOS_JUEGO.map((valor) => ({
              valor,
              etiqueta: t(`perfil.tipoJuegoCorto.${valor}`),
            }))}
            seleccionMultiple={valores.tiposJuego}
            onSeleccionMultiple={(seleccion) => {
              if (seleccion.length > 0) {
                setValue('tiposJuego', seleccion, { shouldValidate: true });
              }
            }}
            testIDPrefijo="categoria"
          />
          {errors.tiposJuego ? (
            <Text style={estilos.error} accessibilityRole="alert">
              {t(errors.tiposJuego.message ?? 'perfil.errores.tiposJuego')}
            </Text>
          ) : null}
          <TextoJuegos
            juegos={valores.juegosTengo}
            vacio={t('perfil.editar.sinJuegosTengo')}
            etiquetaTipo={(tipo) => t(`perfil.tipoJuegoCorto.${tipo}`)}
            etiquetaQuitar={(nombre) => t('perfil.editar.quitarJuego', { nombre })}
            onQuitar={(juego) => quitarJuego('juegosTengo', juego)}
            testIDPrefijo="juego-tengo"
          />

          <Text style={estilos.tituloTarjetaSecundario}>
            {t('perfil.editar.juegosQuieroProbar')}
          </Text>
          <TextoJuegos
            juegos={valores.juegosQuieroProbar}
            vacio={t('perfil.editar.sinJuegosProbar')}
            etiquetaTipo={(tipo) => t(`perfil.tipoJuegoCorto.${tipo}`)}
            etiquetaQuitar={(nombre) => t('perfil.editar.quitarJuego', { nombre })}
            onQuitar={(juego) => quitarJuego('juegosQuieroProbar', juego)}
            testIDPrefijo="juego-quiero"
          />

          <View style={estilos.separador} />

          <Text style={estilos.etiqueta}>{t('perfil.editar.eligeCategoria')}</Text>
          <CampoTexto
            etiqueta={t('perfil.anadirJuego')}
            valor={nombreNuevo}
            onChangeText={setNombreNuevo}
            placeholder={t('perfil.editar.juegoPlaceholder')}
            error={errorJuego ? t(errorJuego) : undefined}
            maxLength={80}
            autoCapitalize="words"
            testID="campo-nuevo-juego"
          />
          <Text style={estilos.etiquetaPequena}>{t('perfil.editar.tipo')}</Text>
          <GrupoChips
            opciones={TIPOS_JUEGO.map((valor) => ({
              valor,
              etiqueta: t(`perfil.tipoJuegoCorto.${valor}`),
            }))}
            seleccionUnica={tipoNuevo}
            onSeleccionUnica={setTipoNuevo}
            testIDPrefijo="nuevo-juego-tipo"
          />
          <Text style={estilos.etiquetaPequena}>{t('perfil.editar.lista')}</Text>
          <GrupoChips
            opciones={LISTAS_JUEGO.map((valor) => ({
              valor,
              etiqueta:
                valor === 'tengo'
                  ? t('perfil.editar.listaTengo')
                  : t('perfil.editar.listaQuieroProbar'),
            }))}
            seleccionUnica={listaNueva}
            onSeleccionUnica={setListaNueva}
            testIDPrefijo="nuevo-juego-lista"
          />
          <BotonPrincipal
            titulo={t('perfil.editar.anadir')}
            onPress={anadirJuego}
            icono="plus"
            variante="secundario"
            testID="boton-anadir-juego"
          />
        </Tarjeta>
      </ScrollView>

      <View style={estilos.pie}>
        <BotonPrincipal
          titulo={
            guardarMutation.isPending
              ? t('perfil.editar.guardando')
              : t('perfil.editar.guardar')
          }
          onPress={() => {
            void guardar();
          }}
          icono="check"
          cargando={guardarMutation.isPending}
          deshabilitado={subiendoFoto}
          testID="boton-guardar-ficha"
        />
      </View>
    </KeyboardAvoidingView>
  );
}

interface PropsTextoJuegos {
  juegos: readonly JuegoSeleccionado[];
  vacio: string;
  etiquetaTipo: (tipo: TipoJuego) => string;
  etiquetaQuitar: (nombre: string) => string;
  onQuitar: (juego: JuegoSeleccionado) => void;
  testIDPrefijo: string;
}

function TextoJuegos({
  juegos,
  vacio,
  etiquetaTipo,
  etiquetaQuitar,
  onQuitar,
  testIDPrefijo,
}: PropsTextoJuegos) {
  if (juegos.length === 0) {
    return <Text style={estilos.ayuda}>{vacio}</Text>;
  }
  return (
    <View style={estilos.chips}>
      {juegos.map((juego) => (
        <ChipJuego
          key={`${juego.tipo}-${juego.nombreJuego}`}
          nombre={juego.nombreJuego}
          tipo={juego.tipo}
          etiquetaTipo={etiquetaTipo(juego.tipo)}
          etiquetaQuitar={etiquetaQuitar(juego.nombreJuego)}
          onQuitar={() => onQuitar(juego)}
          testID={`${testIDPrefijo}-${juego.nombreJuego}`}
        />
      ))}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.paper,
  },
  contenido: {
    padding: espaciado.lg,
    gap: espaciado.lg,
    paddingBottom: espaciado.seccion,
  },
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaciado.md,
    padding: espaciado.xl,
    backgroundColor: colores.paper,
  },
  textoCargando: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 14,
    color: colores.inkSuave,
  },
  textoError: {
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 14,
    color: colores.error,
    textAlign: 'center',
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
  tituloTarjeta: {
    fontFamily: familiasFuente.titulo,
    fontSize: 18,
    color: colores.ink,
  },
  tituloTarjetaSecundario: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 15,
    color: colores.ink,
    marginTop: espaciado.sm,
  },
  etiqueta: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 14,
    color: colores.ink,
  },
  etiquetaPequena: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 13,
    color: colores.inkSuave,
  },
  ayuda: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 12,
    color: colores.inkSuave,
  },
  bloque: {
    gap: espaciado.sm,
  },
  filaContador: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contador: {
    fontFamily: familiasFuente.mono,
    fontSize: 11,
    color: colores.inkSuave,
  },
  valorRadio: {
    fontFamily: familiasFuente.mono,
    fontSize: 14,
    color: colores.primary,
  },
  limite: {
    fontFamily: familiasFuente.mono,
    fontSize: 11,
    color: colores.inkSuave,
  },
  slider: {
    width: '100%',
    height: 36,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaciado.sm,
  },
  separador: {
    height: 2,
    backgroundColor: colores.outlineVariante,
    borderRadius: radios.full,
    marginVertical: espaciado.xs,
  },
  error: {
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 12,
    color: colores.error,
  },
  pie: {
    paddingHorizontal: espaciado.lg,
    paddingTop: espaciado.md,
    paddingBottom: espaciado.md,
    backgroundColor: colores.paper,
    borderTopWidth: 2,
    borderTopColor: colores.outlineVariante,
  },
});
