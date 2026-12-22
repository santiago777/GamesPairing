import { StyleSheet } from 'react-native';

export const estilosAutenticacion = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  contenido: {
    flexGrow: 1,
    padding: 24,
    gap: 16,
  },
  titulo: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 15,
    color: '#4B5563',
    textAlign: 'center',
    marginBottom: 8,
  },
  errorGeneral: {
    backgroundColor: '#FEF2F2',
    borderColor: '#FCA5A5',
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    color: '#B91C1C',
    fontSize: 14,
  },
  separador: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 4,
  },
  linea: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  textoSeparador: {
    fontSize: 13,
    color: '#6B7280',
  },
  pie: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  textoPie: {
    fontSize: 14,
    color: '#4B5563',
  },
  enlace: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1D4ED8',
  },
});
