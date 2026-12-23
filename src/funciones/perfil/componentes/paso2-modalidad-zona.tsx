import Slider from '@react-native-community/slider';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { GrupoChips } from '@/compartido/componentes/grupo-chips';
import { colores, espaciado, familiasFuente, radios } from '@/compartido/tema';
import type { ModalidadJuego } from '@/compartido/tipos/base-datos';
import { BotonPrincipal } from '@/funciones/autenticacion/componentes/boton-principal';
import { CampoTexto } from '@/funciones/autenticacion/componentes/campo-texto';
import {
  DISPONIBILIDADES,
  MODALIDADES,
  RADIO_MAX_KM,
  RADIO_MIN_KM,
  type Disponibilidad,
} from '@/funciones/perfil/constantes';

interface PropsPaso2 {
  modalidad: ModalidadJuego;
  zonaAproximada: string;
  radioBusquedaKm: number;
  disponibilidad: readonly Disponibilidad[];
  ubicacionLista: boolean;
  cargandoUbicacion: boolean;
  errorModalidad?: string;
  errorZona?: string;
  errorDisponibilidad?: string;
  onCambiarModalidad: (valor: ModalidadJuego) => void;
  onCambiarZona: (valor: string) => void;
  onCambiarRadio: (valor: number) => void;
  onCambiarDisponibilidad: (valores: Disponibilidad[]) => void;
  onUsarUbicacion: () => void;
}

export function Paso2ModalidadZona({
  modalidad,
  zonaAproximada,
  radioBusquedaKm,
  disponibilidad,
  ubicacionLista,
  cargandoUbicacion,
  errorModalidad,
  errorZona,
  errorDisponibilidad,
  onCambiarModalidad,
  onCambiarZona,
  onCambiarRadio,
  onCambiarDisponibilidad,
  onUsarUbicacion,
}: PropsPaso2) {
  const { t } = useTranslation();

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.bloque}>
        <Text style={estilos.etiqueta}>{t('perfil.onboarding.paso2.modalidad')}</Text>
        <GrupoChips
          opciones={MODALIDADES.map((valor) => ({
            valor,
            etiqueta: t(`perfil.modalidad.${valor}`),
          }))}
          seleccionUnica={modalidad}
          onSeleccionUnica={onCambiarModalidad}
          testIDPrefijo="modalidad"
        />
        {errorModalidad ? (
          <Text style={estilos.error} accessibilityRole="alert">
            {errorModalidad}
          </Text>
        ) : null}
      </View>

      <CampoTexto
        etiqueta={t('perfil.onboarding.paso2.zona')}
        valor={zonaAproximada}
        onChangeText={onCambiarZona}
        placeholder={t('perfil.onboarding.paso2.zonaPlaceholder')}
        error={errorZona}
        autoCapitalize="words"
        maxLength={80}
        testID="campo-zona"
      />

      <View style={estilos.bloque}>
        <BotonPrincipal
          titulo={t('perfil.onboarding.paso2.ubicacion')}
          onPress={onUsarUbicacion}
          variante="secundario"
          icono="crosshairs-gps"
          cargando={cargandoUbicacion}
          testID="boton-usar-ubicacion"
        />
        <Text style={estilos.ayudaUbicacion}>
          {ubicacionLista
            ? t('perfil.onboarding.paso2.ubicacionLista')
            : t('perfil.onboarding.paso2.ubicacionPendiente')}
        </Text>
      </View>

      <View style={estilos.bloque}>
        <View style={estilos.filaRadio}>
          <Text style={estilos.etiqueta}>{t('perfil.onboarding.paso2.radio')}</Text>
          <Text style={estilos.valorRadio}>
            {t('perfil.km', { valor: radioBusquedaKm })}
          </Text>
        </View>
        <Slider
          style={estilos.slider}
          minimumValue={RADIO_MIN_KM}
          maximumValue={RADIO_MAX_KM}
          step={1}
          value={radioBusquedaKm}
          onValueChange={onCambiarRadio}
          minimumTrackTintColor={colores.primary}
          maximumTrackTintColor={colores.outlineVariante}
          thumbTintColor={colores.primary}
          testID="slider-radio"
        />
        <View style={estilos.filaRadio}>
          <Text style={estilos.limite}>{t('perfil.km', { valor: RADIO_MIN_KM })}</Text>
          <Text style={estilos.limite}>{t('perfil.km', { valor: RADIO_MAX_KM })}</Text>
        </View>
      </View>

      <View style={estilos.bloque}>
        <Text style={estilos.etiqueta}>{t('perfil.onboarding.paso2.disponibilidad')}</Text>
        <GrupoChips
          opciones={DISPONIBILIDADES.map((valor) => ({
            valor,
            etiqueta: t(`perfil.disponibilidad.${valor}`),
          }))}
          seleccionMultiple={disponibilidad}
          onSeleccionMultiple={(valores) => onCambiarDisponibilidad(valores)}
          testIDPrefijo="disponibilidad"
        />
        {errorDisponibilidad ? (
          <Text style={estilos.error} accessibilityRole="alert">
            {errorDisponibilidad}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: espaciado.md,
  },
  bloque: {
    gap: espaciado.sm,
  },
  etiqueta: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 14,
    color: colores.ink,
  },
  filaRadio: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  valorRadio: {
    fontFamily: familiasFuente.mono,
    fontSize: 14,
    color: colores.primary,
  },
  slider: {
    width: '100%',
    height: 36,
  },
  limite: {
    fontFamily: familiasFuente.mono,
    fontSize: 11,
    color: colores.inkSuave,
  },
  ayudaUbicacion: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 12,
    color: colores.inkSuave,
    backgroundColor: colores.surfaceSuave,
    borderRadius: radios.base,
    paddingHorizontal: espaciado.md,
    paddingVertical: espaciado.sm,
  },
  error: {
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 12,
    color: colores.error,
  },
});
