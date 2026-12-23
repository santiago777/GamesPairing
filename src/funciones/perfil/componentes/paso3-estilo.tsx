import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/compartido/componentes/chip';
import { GrupoChips } from '@/compartido/componentes/grupo-chips';
import { colores, espaciado, familiasFuente, radios } from '@/compartido/tema';
import type { AmbienteBusqueda, RolHabitual } from '@/compartido/tipos/base-datos';
import { CampoTexto } from '@/funciones/autenticacion/componentes/campo-texto';
import {
  AMBIENTES_BUSCADOS,
  CATALOGO_QUIERO_PROBAR,
  MAX_BIOGRAFIA,
  ROLES_HABITUALES,
  type JuegoSeleccionado,
} from '@/funciones/perfil/constantes';
import { existeJuego } from '@/funciones/perfil/utilidades/validacion';

interface PropsPaso3 {
  rolHabitual: RolHabitual;
  ambienteBuscado: readonly AmbienteBusqueda[];
  biografia: string;
  juegosQuieroProbar: readonly JuegoSeleccionado[];
  errorRol?: string;
  errorAmbiente?: string;
  errorBiografia?: string;
  onCambiarRol: (valor: RolHabitual) => void;
  onCambiarAmbiente: (valores: AmbienteBusqueda[]) => void;
  onCambiarBiografia: (valor: string) => void;
  onToggleJuegoProbar: (juego: JuegoSeleccionado) => void;
}

export function Paso3Estilo({
  rolHabitual,
  ambienteBuscado,
  biografia,
  juegosQuieroProbar,
  errorRol,
  errorAmbiente,
  errorBiografia,
  onCambiarRol,
  onCambiarAmbiente,
  onCambiarBiografia,
  onToggleJuegoProbar,
}: PropsPaso3) {
  const { t } = useTranslation();

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.bloque}>
        <Text style={estilos.etiqueta}>{t('perfil.onboarding.paso3.rol')}</Text>
        <GrupoChips
          opciones={ROLES_HABITUALES.map((valor) => ({
            valor,
            etiqueta: t(`perfil.rol.${valor}`),
          }))}
          seleccionUnica={rolHabitual}
          onSeleccionUnica={onCambiarRol}
          testIDPrefijo="rol"
        />
        {errorRol ? (
          <Text style={estilos.error} accessibilityRole="alert">
            {errorRol}
          </Text>
        ) : null}
      </View>

      <View style={estilos.bloque}>
        <Text style={estilos.etiqueta}>{t('perfil.onboarding.paso3.ambiente')}</Text>
        <GrupoChips
          opciones={AMBIENTES_BUSCADOS.map((valor) => ({
            valor,
            etiqueta: t(`perfil.ambiente.${valor}`),
          }))}
          seleccionMultiple={ambienteBuscado}
          onSeleccionMultiple={(valores) => onCambiarAmbiente(valores)}
          testIDPrefijo="ambiente"
        />
        {errorAmbiente ? (
          <Text style={estilos.error} accessibilityRole="alert">
            {errorAmbiente}
          </Text>
        ) : null}
      </View>

      <View style={estilos.bloque}>
        <View style={estilos.filaContador}>
          <Text style={estilos.etiqueta}>{t('perfil.onboarding.paso3.presentacion')}</Text>
          <Text style={estilos.contador}>
            {t('perfil.editar.contador', {
              actual: biografia.length,
              max: MAX_BIOGRAFIA,
            })}
          </Text>
        </View>
        <CampoTexto
          etiqueta={t('perfil.editar.biografia')}
          valor={biografia}
          onChangeText={onCambiarBiografia}
          placeholder={t('perfil.onboarding.paso3.presentacionPlaceholder')}
          error={errorBiografia}
          multiline
          maxLength={MAX_BIOGRAFIA}
          autoCapitalize="sentences"
          testID="campo-biografia"
        />
      </View>

      <View style={estilos.bloque}>
        <Text style={estilos.etiqueta}>{t('perfil.onboarding.paso3.quieroProbar')}</Text>
        <View style={estilos.chips}>
          {CATALOGO_QUIERO_PROBAR.map((juego) => (
            <Chip
              key={juego.nombreJuego}
              etiqueta={t(juego.claveTraduccion)}
              seleccionado={existeJuego(juegosQuieroProbar, juego)}
              onPress={() =>
                onToggleJuegoProbar({ nombreJuego: juego.nombreJuego, tipo: juego.tipo })
              }
              fondo={colores.tagMesa}
              testID={`quiero-probar-${juego.nombreJuego}`}
            />
          ))}
        </View>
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
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaciado.sm,
  },
  error: {
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 12,
    color: colores.error,
    backgroundColor: colores.errorContainer,
    borderRadius: radios.base,
    paddingHorizontal: espaciado.sm,
    paddingVertical: espaciado.xs,
  },
});
