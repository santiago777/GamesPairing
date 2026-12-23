import { z } from 'zod';

import {
  AMBIENTES_BUSCADOS,
  CLASES_DND,
  DISPONIBILIDADES,
  MAX_BIOGRAFIA,
  MODALIDADES,
  NIVELES,
  RADIO_MAX_KM,
  RADIO_MIN_KM,
  ROLES_HABITUALES,
  TIPOS_JUEGO,
} from '@/funciones/perfil/constantes';

const esquemaJuego = z.object({
  nombreJuego: z
    .string()
    .trim()
    .min(1, 'perfil.errores.juegoNombre')
    .max(80, 'perfil.errores.juegoNombre'),
  tipo: z.enum(['mesa', 'rol', 'tcg']),
});

const formaBase = {
  apodo: z
    .string()
    .trim()
    .min(2, 'perfil.errores.apodo')
    .max(30, 'perfil.errores.apodo'),
  biografia: z.string().trim().max(MAX_BIOGRAFIA, 'perfil.errores.biografia'),
  zonaAproximada: z
    .string()
    .trim()
    .min(2, 'perfil.errores.zona')
    .max(80, 'perfil.errores.zona'),
  tiposJuego: z.array(z.enum(TIPOS_JUEGO)).min(1, 'perfil.errores.tiposJuego'),
  modalidad: z.enum(MODALIDADES, { error: 'perfil.errores.modalidad' }),
  disponibilidad: z
    .array(z.enum(DISPONIBILIDADES))
    .min(1, 'perfil.errores.disponibilidad'),
  radioBusquedaKm: z
    .number()
    .min(RADIO_MIN_KM, 'perfil.errores.radio')
    .max(RADIO_MAX_KM, 'perfil.errores.radio'),
  rolHabitual: z.enum(ROLES_HABITUALES, { error: 'perfil.errores.rol' }),
  ambienteBuscado: z
    .array(z.enum(AMBIENTES_BUSCADOS))
    .min(1, 'perfil.errores.ambiente'),
  claseDnd: z.enum(CLASES_DND, { error: 'perfil.errores.clase' }),
  juegosTengo: z.array(esquemaJuego),
  juegosQuieroProbar: z.array(esquemaJuego),
};

export const esquemaOnboarding = z.object(formaBase);
export type DatosOnboarding = z.infer<typeof esquemaOnboarding>;

export const esquemaEditarPerfil = z.object({
  ...formaBase,
  nivel: z.enum(NIVELES),
});
export type DatosEditarPerfil = z.infer<typeof esquemaEditarPerfil>;

export const esquemaNuevoJuego = esquemaJuego;
export type DatosNuevoJuego = z.infer<typeof esquemaNuevoJuego>;

/** Comprueba si un juego ya esta en una lista (sin distinguir mayusculas). */
export function existeJuego(
  lista: readonly { nombreJuego: string; tipo: string }[],
  juego: { nombreJuego: string; tipo: string },
): boolean {
  const nombreNormalizado = juego.nombreJuego.trim().toLocaleLowerCase();
  return lista.some(
    (elemento) =>
      elemento.tipo === juego.tipo &&
      elemento.nombreJuego.trim().toLocaleLowerCase() === nombreNormalizado,
  );
}

/** Anade un juego evitando duplicados. */
export function anadirJuegoSinDuplicar(
  lista: readonly { nombreJuego: string; tipo: string }[],
  juego: { nombreJuego: string; tipo: string },
): { nombreJuego: string; tipo: string }[] {
  if (existeJuego(lista, juego)) {
    return [...lista];
  }
  return [...lista, { nombreJuego: juego.nombreJuego.trim(), tipo: juego.tipo }];
}

/** Quita un juego de una lista comparando nombre (sin mayusculas) y tipo. */
export function quitarJuegoDeLista<T extends { nombreJuego: string; tipo: string }>(
  lista: readonly T[],
  juego: { nombreJuego: string; tipo: string },
): T[] {
  const nombreNormalizado = juego.nombreJuego.trim().toLocaleLowerCase();
  return lista.filter(
    (elemento) =>
      !(
        elemento.tipo === juego.tipo &&
        elemento.nombreJuego.trim().toLocaleLowerCase() === nombreNormalizado
      ),
  );
}
