import { StyleSheet } from 'react-native';

import { colores, familiasFuente, radios, sombraSolida } from '@/compartido/tema';

export const estilosAutenticacion = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: colores.paper,
  },
  contenido: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 32,
    gap: 16,
    justifyContent: 'center',
  },
  tarjeta: {
    backgroundColor: colores.surface,
    borderWidth: 2,
    borderColor: colores.ink,
    borderRadius: radios.lg,
    padding: 16,
    gap: 14,
    ...sombraSolida(3),
  },
  titulo: {
    fontFamily: familiasFuente.titulo,
    fontSize: 24,
    lineHeight: 30,
    color: colores.ink,
    textAlign: 'center',
  },
  tituloIzquierda: {
    fontFamily: familiasFuente.titulo,
    fontSize: 24,
    lineHeight: 30,
    color: colores.ink,
  },
  subtitulo: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 15,
    color: colores.inkSuave,
    textAlign: 'center',
    marginBottom: 4,
  },
  subtituloIzquierda: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 14,
    color: colores.inkSuave,
  },
  errorGeneral: {
    backgroundColor: colores.errorContainer,
    borderColor: colores.error,
    borderWidth: 1.5,
    borderRadius: radios.base,
    padding: 12,
    color: colores.onErrorContainer,
    fontFamily: familiasFuente.cuerpoMedio,
    fontSize: 14,
  },
  separador: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 2,
  },
  linea: {
    flex: 1,
    height: 1,
    backgroundColor: colores.outlineVariante,
  },
  textoSeparador: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 13,
    color: colores.inkSuave,
  },
  pie: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 4,
  },
  textoPie: {
    fontFamily: familiasFuente.cuerpo,
    fontSize: 14,
    color: colores.inkSuave,
  },
  enlace: {
    fontFamily: familiasFuente.cuerpoNegrita,
    fontSize: 14,
    color: colores.primary,
    textDecorationLine: 'underline',
  },
});
