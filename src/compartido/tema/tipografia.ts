export const familiasFuente = {
  titulo: 'PermanentMarker_400Regular',
  cuerpo: 'Truculenta_400Regular',
  cuerpoMedio: 'Truculenta_500Medium',
  cuerpoSemiNegrita: 'Truculenta_600SemiBold',
  cuerpoNegrita: 'Truculenta_700Bold',
  mono: 'SplineSansMono_600SemiBold',
} as const;

export const tipografia = {
  displayGrande: {
    fontFamily: familiasFuente.titulo,
    fontSize: 40,
    lineHeight: 46,
  },
  tituloPantalla: {
    fontFamily: familiasFuente.titulo,
    fontSize: 28,
    lineHeight: 34,
  },
  tituloTarjeta: {
    fontFamily: familiasFuente.titulo,
    fontSize: 20,
    lineHeight: 26,
  },
  tituloGrande: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 20,
    lineHeight: 26,
  },
  tituloMedio: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 16,
    lineHeight: 22,
    letterSpacing: 0.1,
  },
  cuerpoGrande: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 16,
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  cuerpo: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 14,
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  etiqueta: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0.2,
  },
  mono: {
    fontFamily: familiasFuente.mono,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.3,
  },
} as const;
