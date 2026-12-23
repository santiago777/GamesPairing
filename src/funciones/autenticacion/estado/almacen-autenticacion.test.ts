import { useAlmacenAutenticacion } from '@/funciones/autenticacion/estado/almacen-autenticacion';

describe('almacen de autenticacion', () => {
  beforeEach(() => {
    useAlmacenAutenticacion.setState({
      sesion: null,
      cargando: true,
      registroCompleto: false,
      apodo: null,
      datosPendientes: null,
    });
  });

  it('guarda y limpia los datos pendientes de registro', () => {
    useAlmacenAutenticacion.getState().guardarDatosPendientes({
      apodo: 'Ana',
      fechaNacimiento: '1995-05-10',
    });
    expect(useAlmacenAutenticacion.getState().datosPendientes).toEqual({
      apodo: 'Ana',
      fechaNacimiento: '1995-05-10',
    });

    useAlmacenAutenticacion.getState().guardarDatosPendientes(null);
    expect(useAlmacenAutenticacion.getState().datosPendientes).toBeNull();
  });

  it('actualiza el estado de registro y el apodo', () => {
    useAlmacenAutenticacion.getState().establecerRegistro(true, 'Ana');
    expect(useAlmacenAutenticacion.getState().registroCompleto).toBe(true);
    expect(useAlmacenAutenticacion.getState().apodo).toBe('Ana');

    useAlmacenAutenticacion.getState().establecerCargando(false);
    expect(useAlmacenAutenticacion.getState().cargando).toBe(false);
  });
});
