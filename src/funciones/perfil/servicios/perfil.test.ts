import { obtenerClienteSupabase } from '@/compartido/servicios/cliente-supabase';
import {
  claveErrorPerfil,
  eliminarCuentaUsuario,
  ErrorPerfil,
  guardarFichaJugador,
  guardarOnboarding,
  obtenerFichaJugador,
  redondearCoordenada,
  redondearUbicacion,
  subirAvatarJugador,
} from '@/funciones/perfil/servicios/perfil';
import type { DatosEditarPerfil, DatosOnboarding } from '@/funciones/perfil/utilidades/validacion';

jest.mock('@/compartido/servicios/cliente-supabase', () => ({
  obtenerClienteSupabase: jest.fn(),
}));

const obtenerClienteMock = obtenerClienteSupabase as jest.Mock;

const datosOnboarding: DatosOnboarding = {
  apodo: ' Lulu ',
  biografia: '  Me gusta el rol  ',
  zonaAproximada: ' Madrid - Centro ',
  tiposJuego: ['rol'],
  modalidad: 'ambas',
  disponibilidad: ['viernes_tarde'],
  radioBusquedaKm: 15,
  rolHabitual: 'jugador',
  ambienteBuscado: ['risa_casual'],
  claseDnd: 'bardo',
  juegosTengo: [
    { nombreJuego: 'D&D 5e', tipo: 'rol' },
    { nombreJuego: 'D&D 5e', tipo: 'rol' },
  ],
  juegosQuieroProbar: [{ nombreJuego: 'Root', tipo: 'mesa' }],
};

function crearConsulta(respuesta: { error: null | { message: string }; data?: unknown }) {
  const consulta: Record<string, jest.Mock> = {};
  for (const metodo of ['select', 'eq', 'order', 'update', 'delete']) {
    consulta[metodo] = jest.fn(() => consulta);
  }
  consulta.maybeSingle = jest.fn(() => Promise.resolve(respuesta));
  consulta.upsert = jest.fn(() => Promise.resolve(respuesta));
  consulta.insert = jest.fn(() => Promise.resolve(respuesta));
  // Para delete().eq() y update().eq() encadenados que terminan en promesa
  consulta.then = jest.fn(
    (resolver: (valor: unknown) => unknown, rechazar?: (error: unknown) => unknown) =>
      Promise.resolve(respuesta).then(resolver, rechazar),
  );
  return consulta;
}

describe('servicio de perfil', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('redondea coordenadas a dos decimales y respeta limites', () => {
    expect(redondearCoordenada(40.416775)).toBe(40.42);
    expect(redondearCoordenada(-3.70379)).toBe(-3.7);
    expect(redondearUbicacion(40.416775, -3.70379)).toEqual({
      latRedondeada: 40.42,
      lonRedondeada: -3.7,
    });
  });

  it('guarda el onboarding completo con perfil, juegos sin duplicar y ubicacion redondeada', async () => {
    const upsertPerfil = jest.fn().mockResolvedValue({ error: null });
    const upsertUbicacion = jest.fn().mockResolvedValue({ error: null });
    const consultaJuegos = crearConsulta({ error: null });
    const from = jest.fn((tabla: string) => {
      if (tabla === 'perfiles') {
        return { upsert: upsertPerfil };
      }
      if (tabla === 'juegos_favoritos') {
        return consultaJuegos;
      }
      return { upsert: upsertUbicacion };
    });
    obtenerClienteMock.mockReturnValue({ from });

    await guardarOnboarding('usuario-1', datosOnboarding, {
      latRedondeada: 40.416775,
      lonRedondeada: -3.70379,
    });

    expect(upsertPerfil).toHaveBeenCalledWith(
      {
        id: 'usuario-1',
        apodo: 'Lulu',
        biografia: 'Me gusta el rol',
        zona_aproximada: 'Madrid - Centro',
        tipos_juego: ['rol'],
        modalidad: 'ambas',
        disponibilidad: ['viernes_tarde'],
        radio_busqueda_km: 15,
        rol_habitual: 'jugador',
        ambiente_buscado: ['risa_casual'],
        clase_dnd: 'bardo',
        perfil_completo: true,
      },
      { onConflict: 'id' },
    );
    expect(consultaJuegos.delete).toHaveBeenCalled();
    expect(consultaJuegos.insert).toHaveBeenCalledWith([
      {
        usuario_id: 'usuario-1',
        nombre_juego: 'D&D 5e',
        tipo: 'rol',
        lista: 'tengo',
      },
      {
        usuario_id: 'usuario-1',
        nombre_juego: 'Root',
        tipo: 'mesa',
        lista: 'quiero_probar',
      },
    ]);
    expect(upsertUbicacion).toHaveBeenCalledWith(
      {
        usuario_id: 'usuario-1',
        lat_redondeada: 40.42,
        lon_redondeada: -3.7,
      },
      { onConflict: 'usuario_id' },
    );
  });

  it('lanza ErrorPerfil traducido si falla el guardado del onboarding', async () => {
    const upsets = jest.fn().mockResolvedValue({ error: { message: 'boom' } });
    obtenerClienteMock.mockReturnValue({ from: jest.fn(() => ({ upsert: upsets })) });

    await expect(guardarOnboarding('usuario-1', datosOnboarding)).rejects.toMatchObject({
      claveMensaje: 'perfil.errores.guardar',
    });
  });

  it('actualiza la ficha editable sin tocar el onboarding', async () => {
    const updatePerfil = jest.fn(() => ({ eq: jest.fn().mockResolvedValue({ error: null }) }));
    const consultaJuegos = crearConsulta({ error: null });
    const from = jest.fn((tabla: string) =>
      tabla === 'perfiles' ? { update: updatePerfil } : consultaJuegos,
    );
    obtenerClienteMock.mockReturnValue({ from });

    const datosFicha: DatosEditarPerfil = {
      ...datosOnboarding,
      nivel: 'avanzado',
      juegosTengo: [],
      juegosQuieroProbar: [],
    };
    await guardarFichaJugador('usuario-1', datosFicha);

    expect(updatePerfil).toHaveBeenCalledWith(
      expect.objectContaining({
        apodo: 'Lulu',
        nivel: 'avanzado',
        clase_dnd: 'bardo',
      }),
    );
    expect(consultaJuegos.delete).toHaveBeenCalled();
    expect(consultaJuegos.insert).not.toHaveBeenCalled();
  });

  it('carga la ficha con la url firmada del avatar', async () => {
    const perfil = {
      id: 'usuario-1',
      apodo: 'Lulu',
      avatar_url: 'usuario-1/avatar.jpg',
      biografia: null,
      idiomas: ['es'],
      tipos_juego: ['rol'],
      nivel: 'principiante',
      modalidad: 'ambas',
      disponibilidad: [],
      zona_aproximada: 'Madrid',
      rol_habitual: 'jugador',
      ambiente_buscado: ['risa_casual'],
      clase_dnd: 'bardo',
      radio_busqueda_km: 25,
      perfil_completo: true,
      creado_en: '2026-01-01',
      actualizado_en: '2026-01-01',
    };
    const consultaPerfil = crearConsulta({ error: null, data: perfil });
    const consultaJuegos = crearConsulta({
      error: null,
      data: [
        {
          id: 'juego-1',
          usuario_id: 'usuario-1',
          nombre_juego: 'Root',
          tipo: 'mesa',
          lista: 'quiero_probar',
          creado_en: '2026-01-01',
        },
      ],
    });
    const consultaUbicacion = crearConsulta({ error: null, data: null });
    const from = jest.fn((tabla: string) => {
      if (tabla === 'perfiles') {
        return consultaPerfil;
      }
      if (tabla === 'juegos_favoritos') {
        return consultaJuegos;
      }
      return consultaUbicacion;
    });
    const createSignedUrl = jest
      .fn()
      .mockResolvedValue({ data: { signedUrl: 'https://firmada/avatar' }, error: null });
    obtenerClienteMock.mockReturnValue({
      from,
      storage: { from: jest.fn(() => ({ createSignedUrl })) },
    });

    const resultado = await obtenerFichaJugador('usuario-1');

    expect(resultado.perfil.apodo).toBe('Lulu');
    expect(resultado.juegos).toHaveLength(1);
    expect(resultado.avatarVisibleUrl).toBe('https://firmada/avatar');
    expect(createSignedUrl).toHaveBeenCalledWith('usuario-1/avatar.jpg', 3600);
  });

  it('sube el avatar al bucket privado y guarda la ruta en el perfil', async () => {
    const upload = jest.fn().mockResolvedValue({ error: null });
    const createSignedUrl = jest
      .fn()
      .mockResolvedValue({ data: { signedUrl: 'https://firmada/nueva' }, error: null });
    const update = jest.fn(() => ({ eq: jest.fn().mockResolvedValue({ error: null }) }));
    obtenerClienteMock.mockReturnValue({
      from: jest.fn(() => ({ update })),
      storage: { from: jest.fn(() => ({ upload, createSignedUrl })) },
    });
    const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValue({
      arrayBuffer: async () => new Uint8Array([0x89, 0x50, 0x4e, 0x47]).buffer,
    } as Response);

    const resultado = await subirAvatarJugador(
      'usuario-1',
      'file:///foto.png',
      'image/png',
    );

    expect(fetchMock).toHaveBeenCalledWith('file:///foto.png');
    expect(upload).toHaveBeenCalledWith(
      'usuario-1/avatar.png',
      expect.any(ArrayBuffer),
      { contentType: 'image/png', upsert: true },
    );
    expect(update).toHaveBeenCalledWith({ avatar_url: 'usuario-1/avatar.png' });
    expect(resultado).toEqual({
      ruta: 'usuario-1/avatar.png',
      urlVisible: 'https://firmada/nueva',
    });
    fetchMock.mockRestore();
  });

  it('invoca la Edge Function de borrado de cuenta y cierra la sesion local', async () => {
    const invoke = jest.fn().mockResolvedValue({ error: null });
    const signOut = jest.fn().mockResolvedValue({ error: null });
    obtenerClienteMock.mockReturnValue({ functions: { invoke }, auth: { signOut } });

    await eliminarCuentaUsuario();

    expect(invoke).toHaveBeenCalledWith('borrar-cuenta', { method: 'POST' });
    expect(signOut).toHaveBeenCalled();
  });

  it('traduce los errores del perfil a claves de i18n', () => {
    expect(claveErrorPerfil(new ErrorPerfil('perfil.errores.foto'))).toBe(
      'perfil.errores.foto',
    );
    expect(claveErrorPerfil(new Error('otro'))).toBe('perfil.errores.guardar');
  });
});
