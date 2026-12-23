import type { Session } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

import { obtenerClienteSupabase } from '@/compartido/servicios/cliente-supabase';
import {
  REDIRECCION_AUTENTICACION,
  VERSION_POLITICA_PRIVACIDAD,
} from '@/funciones/autenticacion/constantes';

export type ProveedorOAuth = 'google' | 'apple';

export class ErrorAutenticacion extends Error {
  readonly claveMensaje: string;

  constructor(claveMensaje: string) {
    super(claveMensaje);
    this.name = 'ErrorAutenticacion';
    this.claveMensaje = claveMensaje;
  }
}

interface ErrorConDetalles {
  code?: string;
  message?: string;
  status?: number;
}

export function obtenerClaveErrorAutenticacion(error: ErrorConDetalles | null): string {
  if (!error) {
    return 'autenticacion.errores.generico';
  }

  const codigo = error.code ?? '';
  const mensaje = (error.message ?? '').toLowerCase();

  if (
    codigo === 'invalid_credentials' ||
    mensaje.includes('invalid login credentials')
  ) {
    return 'autenticacion.errores.credencialesInvalidas';
  }

  if (
    codigo === 'email_exists' ||
    codigo === 'user_already_exists' ||
    mensaje.includes('already registered')
  ) {
    return 'autenticacion.errores.correoRegistrado';
  }

  if (
    codigo === 'email_not_confirmed' ||
    mensaje.includes('email not confirmed')
  ) {
    return 'autenticacion.errores.correoNoConfirmado';
  }

  if (codigo === 'weak_password' || mensaje.includes('password should be')) {
    return 'autenticacion.errores.passwordDebil';
  }

  if (
    codigo === 'over_request_rate_limit' ||
    mensaje.includes('rate limit') ||
    mensaje.includes('too many')
  ) {
    return 'autenticacion.errores.demasiadosIntentos';
  }

  if (
    mensaje.includes('network') ||
    mensaje.includes('fetch') ||
    mensaje.includes('failed to fetch')
  ) {
    return 'autenticacion.errores.sinConexion';
  }

  return 'autenticacion.errores.generico';
}

export function claveErrorDesdeDesconocido(error: unknown): string {
  if (error instanceof ErrorAutenticacion) {
    return error.claveMensaje;
  }
  if (error instanceof Error) {
    return obtenerClaveErrorAutenticacion({ message: error.message });
  }
  return 'autenticacion.errores.generico';
}

export async function obtenerSesionActual(): Promise<Session | null> {
  const cliente = obtenerClienteSupabase();
  const { data, error } = await cliente.auth.getSession();
  if (error) {
    return null;
  }
  return data.session;
}

export async function registrarseConCorreo(
  correo: string,
  password: string,
): Promise<{ sesion: Session | null }> {
  const cliente = obtenerClienteSupabase();
  const { data, error } = await cliente.auth.signUp({
    email: correo.trim(),
    password,
  });

  if (error) {
    throw new ErrorAutenticacion(obtenerClaveErrorAutenticacion(error));
  }

  return { sesion: data.session };
}

export async function iniciarSesionConCorreo(
  correo: string,
  password: string,
): Promise<Session> {
  const cliente = obtenerClienteSupabase();
  const { data, error } = await cliente.auth.signInWithPassword({
    email: correo.trim(),
    password,
  });

  if (error) {
    throw new ErrorAutenticacion(obtenerClaveErrorAutenticacion(error));
  }

  if (!data.session) {
    throw new ErrorAutenticacion('autenticacion.errores.generico');
  }

  return data.session;
}

function parsearParametros(cadena: string): Record<string, string> {
  const parametros: Record<string, string> = {};
  if (!cadena) {
    return parametros;
  }
  for (const parte of cadena.split('&')) {
    if (!parte) {
      continue;
    }
    const [claveBruta, valorBruto = ''] = parte.split('=');
    if (!claveBruta) {
      continue;
    }
    try {
      parametros[decodeURIComponent(claveBruta)] = decodeURIComponent(
        valorBruto.replace(/\+/g, ' '),
      );
    } catch {
      parametros[claveBruta] = valorBruto;
    }
  }
  return parametros;
}

export function obtenerParametrosUrl(url: string): Record<string, string> {
  const [sinHash, hash = ''] = url.split('#');
  const [, consulta = ''] = (sinHash ?? '').split('?');
  return {
    ...parsearParametros(consulta),
    ...parsearParametros(hash),
  };
}

export async function completarSesionDesdeUrl(url: string): Promise<boolean> {
  const parametros = obtenerParametrosUrl(url);
  if (parametros.error || parametros.error_description) {
    throw new ErrorAutenticacion('autenticacion.errores.oauth');
  }

  const cliente = obtenerClienteSupabase();

  if (parametros.code) {
    const { error } = await cliente.auth.exchangeCodeForSession(parametros.code);
    if (error) {
      throw new ErrorAutenticacion(obtenerClaveErrorAutenticacion(error));
    }
    return true;
  }

  const tokenAcceso = parametros.access_token;
  const tokenRefresco = parametros.refresh_token;
  if (tokenAcceso && tokenRefresco) {
    const { error } = await cliente.auth.setSession({
      access_token: tokenAcceso,
      refresh_token: tokenRefresco,
    });
    if (error) {
      throw new ErrorAutenticacion(obtenerClaveErrorAutenticacion(error));
    }
    return true;
  }

  return false;
}

export async function iniciarSesionConProveedor(
  proveedor: ProveedorOAuth,
): Promise<boolean> {
  const cliente = obtenerClienteSupabase();
  const redireccion = Linking.createURL(REDIRECCION_AUTENTICACION);

  const { data, error } = await cliente.auth.signInWithOAuth({
    provider: proveedor,
    options: {
      redirectTo: redireccion,
      skipBrowserRedirect: true,
    },
  });

  if (error) {
    throw new ErrorAutenticacion(obtenerClaveErrorAutenticacion(error));
  }

  if (!data.url) {
    throw new ErrorAutenticacion('autenticacion.errores.oauth');
  }

  const resultado = await WebBrowser.openAuthSessionAsync(data.url, redireccion);
  if (resultado.type !== 'success' || !resultado.url) {
    return false;
  }

  return completarSesionDesdeUrl(resultado.url);
}

export async function cerrarSesion(): Promise<void> {
  const cliente = obtenerClienteSupabase();
  const { error } = await cliente.auth.signOut();
  if (error) {
    throw new ErrorAutenticacion(obtenerClaveErrorAutenticacion(error));
  }
}

export interface RegistroInicial {
  usuarioId: string;
  apodo: string;
  fechaNacimiento: string;
}

export async function guardarRegistroInicial(datos: RegistroInicial): Promise<void> {
  const cliente = obtenerClienteSupabase();

  const { error: errorPerfil } = await cliente.from('perfiles').upsert(
    {
      id: datos.usuarioId,
      apodo: datos.apodo.trim(),
    },
    { onConflict: 'id' },
  );
  if (errorPerfil) {
    throw new ErrorAutenticacion('autenticacion.errores.guardarRegistro');
  }

  const { error: errorDatosPrivados } = await cliente
    .from('datos_privados_usuario')
    .upsert(
      {
        usuario_id: datos.usuarioId,
        fecha_nacimiento: datos.fechaNacimiento,
      },
      { onConflict: 'usuario_id' },
    );
  if (errorDatosPrivados) {
    throw new ErrorAutenticacion('autenticacion.errores.guardarRegistro');
  }

  const { error: errorConsentimiento } = await cliente
    .from('consentimientos_rgpd')
    .upsert(
      {
        usuario_id: datos.usuarioId,
        version_politica: VERSION_POLITICA_PRIVACIDAD,
      },
      {
        onConflict: 'usuario_id,version_politica',
        ignoreDuplicates: true,
      },
    );
  if (errorConsentimiento) {
    throw new ErrorAutenticacion('autenticacion.errores.guardarRegistro');
  }
}

export interface EstadoRegistro {
  completo: boolean;
  perfilCompleto: boolean;
  apodo: string | null;
}

export async function verificarRegistroCompleto(usuarioId: string): Promise<EstadoRegistro> {
  const cliente = obtenerClienteSupabase();

  const [resultadoPerfil, resultadoConsentimiento] = await Promise.all([
    cliente
      .from('perfiles')
      .select('id, apodo, perfil_completo')
      .eq('id', usuarioId)
      .maybeSingle(),
    cliente
      .from('consentimientos_rgpd')
      .select('id')
      .eq('usuario_id', usuarioId)
      .eq('version_politica', VERSION_POLITICA_PRIVACIDAD)
      .maybeSingle(),
  ]);

  if (resultadoPerfil.error || resultadoConsentimiento.error) {
    throw new ErrorAutenticacion('autenticacion.errores.verificarRegistro');
  }

  const perfil = resultadoPerfil.data as {
    id: string;
    apodo: string;
    perfil_completo: boolean;
  } | null;
  const consentimiento = resultadoConsentimiento.data as { id: string } | null;

  return {
    completo: Boolean(perfil && consentimiento),
    perfilCompleto: Boolean(perfil?.perfil_completo),
    apodo: perfil?.apodo ?? null,
  };
}
