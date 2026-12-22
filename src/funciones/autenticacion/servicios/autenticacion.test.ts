import { obtenerClienteSupabase } from '@/compartido/servicios/cliente-supabase';
import {
  completarSesionDesdeUrl,
  ErrorAutenticacion,
  guardarRegistroInicial,
  obtenerClaveErrorAutenticacion,
  obtenerParametrosUrl,
} from '@/funciones/autenticacion/servicios/autenticacion';

jest.mock('@/compartido/servicios/cliente-supabase', () => ({
  obtenerClienteSupabase: jest.fn(),
  supabaseConfigurado: jest.fn(() => true),
}));

jest.mock('expo-web-browser', () => ({
  openAuthSessionAsync: jest.fn(),
}));

jest.mock('expo-linking', () => ({
  createURL: jest.fn(() => 'gamespairing://auth-callback'),
}));

const obtenerClienteMock = obtenerClienteSupabase as jest.Mock;

describe('servicio de autenticacion', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('extrae parametros del hash y de la query de la URL', () => {
    expect(
      obtenerParametrosUrl(
        'gamespairing://auth-callback?code=abc#access_token=uno&refresh_token=dos',
      ),
    ).toEqual({ code: 'abc', access_token: 'uno', refresh_token: 'dos' });
  });

  it('traduce los errores habituales de Supabase a claves de traduccion', () => {
    expect(obtenerClaveErrorAutenticacion({ code: 'invalid_credentials' })).toBe(
      'autenticacion.errores.credencialesInvalidas',
    );
    expect(obtenerClaveErrorAutenticacion({ message: 'Email not confirmed' })).toBe(
      'autenticacion.errores.correoNoConfirmado',
    );
    expect(obtenerClaveErrorAutenticacion({ message: 'Failed to fetch' })).toBe(
      'autenticacion.errores.sinConexion',
    );
    expect(obtenerClaveErrorAutenticacion(null)).toBe('autenticacion.errores.generico');
  });

  it('canjea el codigo PKCE al completar la sesion OAuth', async () => {
    const exchangeCodeForSession = jest.fn().mockResolvedValue({ error: null });
    obtenerClienteMock.mockReturnValue({ auth: { exchangeCodeForSession } });

    const resultado = await completarSesionDesdeUrl(
      'gamespairing://auth-callback?code=codigo-123',
    );

    expect(resultado).toBe(true);
    expect(exchangeCodeForSession).toHaveBeenCalledWith('codigo-123');
  });

  it('establece la sesion con tokens en el hash', async () => {
    const setSession = jest.fn().mockResolvedValue({ error: null });
    obtenerClienteMock.mockReturnValue({ auth: { setSession } });

    const resultado = await completarSesionDesdeUrl(
      'gamespairing://auth-callback#access_token=acceso&refresh_token=refresco',
    );

    expect(resultado).toBe(true);
    expect(setSession).toHaveBeenCalledWith({
      access_token: 'acceso',
      refresh_token: 'refresco',
    });
  });

  it('lanza error traducido si el proveedor devuelve error', async () => {
    await expect(
      completarSesionDesdeUrl('gamespairing://auth-callback?error=access_denied'),
    ).rejects.toMatchObject({
      claveMensaje: 'autenticacion.errores.oauth',
    });
  });

  it('guarda perfil, datos privados y consentimiento en tablas separadas', async () => {
    const upsert = jest.fn().mockResolvedValue({ error: null });
    const from = jest.fn(() => ({ upsert }));
    obtenerClienteMock.mockReturnValue({ from });

    await guardarRegistroInicial({
      usuarioId: 'usuario-1',
      apodo: ' Ana ',
      fechaNacimiento: '1995-05-10',
    });

    expect(from).toHaveBeenCalledWith('perfiles');
    expect(from).toHaveBeenCalledWith('datos_privados_usuario');
    expect(from).toHaveBeenCalledWith('consentimientos_rgpd');
    expect(upsert).toHaveBeenCalledWith(
      { id: 'usuario-1', apodo: 'Ana' },
      { onConflict: 'id' },
    );
    expect(upsert).toHaveBeenCalledWith(
      { usuario_id: 'usuario-1', fecha_nacimiento: '1995-05-10' },
      { onConflict: 'usuario_id' },
    );
  });

  it('propaga ErrorAutenticacion si falla el guardado', async () => {
    const upsert = jest.fn().mockResolvedValue({ error: { message: 'fallo' } });
    obtenerClienteMock.mockReturnValue({ from: jest.fn(() => ({ upsert })) });

    await expect(
      guardarRegistroInicial({
        usuarioId: 'usuario-1',
        apodo: 'Ana',
        fechaNacimiento: '1995-05-10',
      }),
    ).rejects.toBeInstanceOf(ErrorAutenticacion);
  });
});
