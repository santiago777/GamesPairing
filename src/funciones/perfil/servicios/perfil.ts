import type { UbicacionAproximada, JuegoFavorito, Perfil } from '@/compartido/tipos/base-datos';
import { obtenerClienteSupabase } from '@/compartido/servicios/cliente-supabase';
import { anadirJuegoSinDuplicar, type DatosEditarPerfil, type DatosOnboarding } from '@/funciones/perfil/utilidades/validacion';

export class ErrorPerfil extends Error {
  readonly claveMensaje: string;

  constructor(claveMensaje: string) {
    super(claveMensaje);
    this.name = 'ErrorPerfil';
    this.claveMensaje = claveMensaje;
  }
}

export interface UbicacionRedondeada {
  latRedondeada: number;
  lonRedondeada: number;
}

export interface FichaJugador {
  perfil: Perfil;
  juegos: JuegoFavorito[];
  ubicacion: UbicacionAproximada | null;
  avatarVisibleUrl: string | null;
}

/**
 * Redondea una coordenada a 2 decimales (aprox. 1 km) para no almacenar
 * ni mostrar nunca la ubicacion exacta.
 */
export function redondearCoordenada(valor: number): number {
  return Number(valor.toFixed(2));
}

export function redondearUbicacion(latitud: number, longitud: number): UbicacionRedondeada {
  const latRedondeada = Math.max(-90, Math.min(90, redondearCoordenada(latitud)));
  const lonRedondeada = Math.max(-180, Math.min(180, redondearCoordenada(longitud)));
  return { latRedondeada, lonRedondeada };
}

const TIEMPO_FIRMA_AVATAR_SEGUNDOS = 3600;

async function resolverUrlAvatar(ruta: string | null): Promise<string | null> {
  if (!ruta) {
    return null;
  }
  if (/^https?:\/\//i.test(ruta)) {
    return ruta;
  }
  const cliente = obtenerClienteSupabase();
  const { data, error } = await cliente.storage
    .from('avatares')
    .createSignedUrl(ruta, TIEMPO_FIRMA_AVATAR_SEGUNDOS);
  if (error || !data) {
    return null;
  }
  return data.signedUrl;
}

interface FilaPerfil {
  id: string;
  apodo: string;
  avatar_url: string | null;
  biografia: string | null;
  idiomas: string[];
  tipos_juego: Perfil['tipos_juego'];
  nivel: Perfil['nivel'];
  modalidad: Perfil['modalidad'];
  disponibilidad: string[];
  zona_aproximada: string | null;
  rol_habitual: Perfil['rol_habitual'];
  ambiente_buscado: Perfil['ambiente_buscado'];
  clase_dnd: Perfil['clase_dnd'];
  radio_busqueda_km: number;
  perfil_completo: boolean;
  creado_en: string;
  actualizado_en: string;
}

export async function obtenerFichaJugador(usuarioId: string): Promise<FichaJugador> {
  const cliente = obtenerClienteSupabase();

  const [respuestaPerfil, respuestaJuegos, respuestaUbicacion] = await Promise.all([
    cliente
      .from('perfiles')
      .select(
        'id, apodo, avatar_url, biografia, idiomas, tipos_juego, nivel, modalidad, disponibilidad, zona_aproximada, rol_habitual, ambiente_buscado, clase_dnd, radio_busqueda_km, perfil_completo, creado_en, actualizado_en',
      )
      .eq('id', usuarioId)
      .maybeSingle(),
    cliente
      .from('juegos_favoritos')
      .select('id, usuario_id, nombre_juego, tipo, lista, creado_en')
      .eq('usuario_id', usuarioId)
      .order('creado_en', { ascending: true }),
    cliente
      .from('ubicaciones_aproximadas')
      .select('usuario_id, lat_redondeada, lon_redondeada, actualizado_en')
      .eq('usuario_id', usuarioId)
      .maybeSingle(),
  ]);

  if (respuestaPerfil.error) {
    throw new ErrorPerfil('perfil.errorCargar');
  }

  const perfil = respuestaPerfil.data as FilaPerfil | null;
  if (!perfil) {
    throw new ErrorPerfil('perfil.sinDatos');
  }

  const juegos = (respuestaJuegos.data ?? []) as JuegoFavorito[];
  const ubicacion = (respuestaUbicacion.data ?? null) as UbicacionAproximada | null;
  const avatarVisibleUrl = await resolverUrlAvatar(perfil.avatar_url);

  return {
    perfil: perfil as Perfil,
    juegos,
    ubicacion,
    avatarVisibleUrl,
  };
}

function construirFilasJuegos(
  usuarioId: string,
  juegosTengo: DatosOnboarding['juegosTengo'],
  juegosQuieroProbar: DatosOnboarding['juegosQuieroProbar'],
) {
  let tengo: { nombreJuego: string; tipo: string }[] = [];
  for (const juego of juegosTengo) {
    tengo = anadirJuegoSinDuplicar(tengo, juego);
  }
  let quiero: { nombreJuego: string; tipo: string }[] = [];
  for (const juego of juegosQuieroProbar) {
    quiero = anadirJuegoSinDuplicar(quiero, juego);
  }

  return [
    ...tengo.map((juego) => ({
      usuario_id: usuarioId,
      nombre_juego: juego.nombreJuego,
      tipo: juego.tipo,
      lista: 'tengo' as const,
    })),
    ...quiero.map((juego) => ({
      usuario_id: usuarioId,
      nombre_juego: juego.nombreJuego,
      tipo: juego.tipo,
      lista: 'quiero_probar' as const,
    })),
  ];
}

async function reemplazarJuegos(
  usuarioId: string,
  juegosTengo: DatosOnboarding['juegosTengo'],
  juegosQuieroProbar: DatosOnboarding['juegosQuieroProbar'],
): Promise<void> {
  const cliente = obtenerClienteSupabase();
  const { error: errorBorrado } = await cliente
    .from('juegos_favoritos')
    .delete()
    .eq('usuario_id', usuarioId);
  if (errorBorrado) {
    throw new ErrorPerfil('perfil.errores.guardar');
  }

  const filas = construirFilasJuegos(usuarioId, juegosTengo, juegosQuieroProbar);
  if (filas.length === 0) {
    return;
  }
  const { error: errorInsercion } = await cliente.from('juegos_favoritos').insert(filas);
  if (errorInsercion) {
    throw new ErrorPerfil('perfil.errores.guardar');
  }
}

async function guardarUbicacion(
  usuarioId: string,
  ubicacion: UbicacionRedondeada | null | undefined,
): Promise<void> {
  if (!ubicacion) {
    return;
  }
  const cliente = obtenerClienteSupabase();
  const redondeada = redondearUbicacion(ubicacion.latRedondeada, ubicacion.lonRedondeada);
  const { error } = await cliente.from('ubicaciones_aproximadas').upsert(
    {
      usuario_id: usuarioId,
      lat_redondeada: redondeada.latRedondeada,
      lon_redondeada: redondeada.lonRedondeada,
    },
    { onConflict: 'usuario_id' },
  );
  if (error) {
    throw new ErrorPerfil('perfil.errores.guardar');
  }
}

export async function guardarOnboarding(
  usuarioId: string,
  datos: DatosOnboarding,
  ubicacion?: UbicacionRedondeada | null,
): Promise<void> {
  const cliente = obtenerClienteSupabase();
  const biografia = datos.biografia.trim();

  const { error: errorPerfil } = await cliente.from('perfiles').upsert(
    {
      id: usuarioId,
      apodo: datos.apodo.trim(),
      biografia: biografia.length > 0 ? biografia : null,
      zona_aproximada: datos.zonaAproximada.trim(),
      tipos_juego: datos.tiposJuego,
      modalidad: datos.modalidad,
      disponibilidad: datos.disponibilidad,
      radio_busqueda_km: datos.radioBusquedaKm,
      rol_habitual: datos.rolHabitual,
      ambiente_buscado: datos.ambienteBuscado,
      clase_dnd: datos.claseDnd,
      perfil_completo: true,
    },
    { onConflict: 'id' },
  );
  if (errorPerfil) {
    throw new ErrorPerfil('perfil.errores.guardar');
  }

  await reemplazarJuegos(usuarioId, datos.juegosTengo, datos.juegosQuieroProbar);
  await guardarUbicacion(usuarioId, ubicacion);
}

export async function guardarFichaJugador(
  usuarioId: string,
  datos: DatosEditarPerfil,
): Promise<void> {
  const cliente = obtenerClienteSupabase();
  const biografia = datos.biografia.trim();

  const { error: errorPerfil } = await cliente
    .from('perfiles')
    .update({
      apodo: datos.apodo.trim(),
      biografia: biografia.length > 0 ? biografia : null,
      zona_aproximada: datos.zonaAproximada.trim(),
      tipos_juego: datos.tiposJuego,
      nivel: datos.nivel,
      modalidad: datos.modalidad,
      disponibilidad: datos.disponibilidad,
      radio_busqueda_km: datos.radioBusquedaKm,
      rol_habitual: datos.rolHabitual,
      ambiente_buscado: datos.ambienteBuscado,
      clase_dnd: datos.claseDnd,
    })
    .eq('id', usuarioId);
  if (errorPerfil) {
    throw new ErrorPerfil('perfil.errores.guardar');
  }

  await reemplazarJuegos(usuarioId, datos.juegosTengo, datos.juegosQuieroProbar);
}

export interface ResultadoSubidaAvatar {
  ruta: string;
  urlVisible: string | null;
}

export async function subirAvatarJugador(
  usuarioId: string,
  uri: string,
  tipoMime?: string | null,
): Promise<ResultadoSubidaAvatar> {
  const cliente = obtenerClienteSupabase();

  let contenido: ArrayBuffer;
  try {
    const respuesta = await fetch(uri);
    contenido = await respuesta.arrayBuffer();
  } catch {
    throw new ErrorPerfil('perfil.errores.foto');
  }

  const tipoContenido =
    tipoMime ?? respuestaTipoContenido(contenido) ?? 'image/jpeg';
  const extension = tipoContenido.includes('png')
    ? 'png'
    : tipoContenido.includes('webp')
      ? 'webp'
      : 'jpg';
  const ruta = `${usuarioId}/avatar.${extension}`;

  const { error: errorSubida } = await cliente.storage
    .from('avatares')
    .upload(ruta, contenido, { contentType: tipoContenido, upsert: true });
  if (errorSubida) {
    throw new ErrorPerfil('perfil.errores.foto');
  }

  const { error: errorPerfil } = await cliente
    .from('perfiles')
    .update({ avatar_url: ruta })
    .eq('id', usuarioId);
  if (errorPerfil) {
    throw new ErrorPerfil('perfil.errores.foto');
  }

  return { ruta, urlVisible: await resolverUrlAvatar(ruta) };
}

/** Devuelve el tipo MIME a partir de la firma binaria basica de la imagen. */
function respuestaTipoContenido(contenido: ArrayBuffer): string | null {
  const bytes = new Uint8Array(contenido.slice(0, 12));
  if (bytes.length >= 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e) {
    return 'image/png';
  }
  if (
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  ) {
    return 'image/webp';
  }
  return 'image/jpeg';
}

export async function eliminarCuentaUsuario(): Promise<void> {
  const cliente = obtenerClienteSupabase();
  const { error } = await cliente.functions.invoke('borrar-cuenta', {
    method: 'POST',
  });
  if (error) {
    throw new ErrorPerfil('ajustes.errores.borrarCuenta');
  }
  // La cuenta ya no existe: cerramos la sesion local para limpiar el estado.
  try {
    await cliente.auth.signOut();
  } catch {
    // Si el servidor ya invalido la sesion, no es un error para el usuario.
  }
}

export function claveErrorPerfil(error: unknown): string {
  if (error instanceof ErrorPerfil) {
    return error.claveMensaje;
  }
  return 'perfil.errores.guardar';
}
