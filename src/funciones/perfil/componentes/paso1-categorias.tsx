import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';

import { Chip } from '@/compartido/componentes/chip';
import { colores, familiasFuente, espaciado } from '@/compartido/tema';
import type { TipoJuego } from '@/compartido/tipos/base-datos';
import {
  CATALOGO_JUEGOS,
  TIPOS_JUEGO,
  type JuegoSeleccionado,
} from '@/funciones/perfil/constantes';
import { existeJuego } from '@/funciones/perfil/utilidades/validacion';
import { TarjetaCategoria, type IconoMaterial } from '@/funciones/perfil/componentes/encabezado-onboarding';

const META_CATEGORIAS: Record<
  TipoJuego,
  { icono: IconoMaterial; claveDescripcion: string; fondo: string }
> = {
  rol: {
    icono: 'sword-cross',
    claveDescripcion: 'perfil.onboarding.paso1.rolDesc',
    fondo: colores.tagRol,
  },
  mesa: {
    icono: 'dice-multiple',
    claveDescripcion: 'perfil.onboarding.paso1.mesaDesc',
    fondo: colores.tagMesa,
  },
  tcg: {
    icono: 'cards-playing-outline',
    claveDescripcion: 'perfil.onboarding.paso1.tcgDesc',
    fondo: colores.tagTcg,
  },
};

interface PropsPaso1 {
  tiposJuego: readonly TipoJuego[];
  juegosTengo: readonly JuegoSeleccionado[];
  onToggleTipo: (tipo: TipoJuego) => void;
  onToggleJuego: (juego: JuegoSeleccionado) => void;
  errorTiposJuego?: string;
}

export function Paso1Categorias({
  tiposJuego,
  juegosTengo,
  onToggleTipo,
  onToggleJuego,
  errorTiposJuego,
}: PropsPaso1) {
  const { t } = useTranslation();

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{t('perfil.onboarding.paso1.categorias')}</Text>
      {TIPOS_JUEGO.map((tipo) => {
        const meta = META_CATEGORIAS[tipo];
        return (
          <TarjetaCategoria
            key={tipo}
            titulo={t(`perfil.tipoJuego.${tipo}`)}
            descripcion={t(meta.claveDescripcion)}
            icono={meta.icono}
            seleccionada={tiposJuego.includes(tipo)}
            fondo={meta.fondo}
            onPress={() => onToggleTipo(tipo)}
            testID={`categoria-${tipo}`}
          />
        );
      })}
      {errorTiposJuego ? (
        <Text style={estilos.error} accessibilityRole="alert">
          {errorTiposJuego}
        </Text>
      ) : null}

      <Text style={estilos.etiqueta}>{t('perfil.onboarding.paso1.titulos')}</Text>
      <View style={estilos.chips}>
        {CATALOGO_JUEGOS.map((juego) => (
          <Chip
            key={juego.nombreJuego}
            etiqueta={t(juego.claveTraduccion)}
            seleccionado={existeJuego(juegosTengo, juego)}
            onPress={() =>
              onToggleJuego({ nombreJuego: juego.nombreJuego, tipo: juego.tipo })
            }
            testID={`juego-${juego.nombreJuego}`}
          />
        ))}
      </View>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: espaciado.md,
  },
  etiqueta: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 14,
    color: colores.ink,
    marginTop: espaciado.xs,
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
  },
});
