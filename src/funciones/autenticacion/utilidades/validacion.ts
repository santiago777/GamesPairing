import { z } from 'zod';

import { EDAD_MINIMA } from '@/funciones/autenticacion/constantes';

interface PartesFecha {
  anio: number;
  mes: number;
  dia: number;
}

export function parsearFecha(fecha: string): PartesFecha | null {
  const coincidencia = /^(\d{4})-(\d{2})-(\d{2})$/.exec(fecha);
  if (!coincidencia) {
    return null;
  }

  const [, anioTexto, mesTexto, diaTexto] = coincidencia;
  if (!anioTexto || !mesTexto || !diaTexto) {
    return null;
  }

  const anio = Number(anioTexto);
  const mes = Number(mesTexto);
  const dia = Number(diaTexto);

  const fechaComprobacion = new Date(Date.UTC(anio, mes - 1, dia));
  if (
    fechaComprobacion.getUTCFullYear() !== anio ||
    fechaComprobacion.getUTCMonth() !== mes - 1 ||
    fechaComprobacion.getUTCDate() !== dia
  ) {
    return null;
  }

  return { anio, mes, dia };
}

export function esFechaValida(fecha: string): boolean {
  return parsearFecha(fecha) !== null;
}

export function calcularEdad(
  fechaNacimiento: string,
  fechaReferencia: Date = new Date(),
): number | null {
  const partes = parsearFecha(fechaNacimiento);
  if (!partes) {
    return null;
  }

  const anioReferencia = fechaReferencia.getFullYear();
  const mesReferencia = fechaReferencia.getMonth() + 1;
  const diaReferencia = fechaReferencia.getDate();

  let edad = anioReferencia - partes.anio;
  if (
    mesReferencia < partes.mes ||
    (mesReferencia === partes.mes && diaReferencia < partes.dia)
  ) {
    edad -= 1;
  }

  return edad;
}

export function esMayorDeEdad(fechaNacimiento: string, fechaReferencia: Date = new Date()): boolean {
  const edad = calcularEdad(fechaNacimiento, fechaReferencia);
  return edad !== null && edad >= EDAD_MINIMA;
}

/**
 * Formatea los digitos introducidos por el usuario como AAAA-MM-DD.
 */
export function formatearFechaEntrada(valor: string): string {
  const digitos = valor.replace(/\D/g, '').slice(0, 8);
  if (digitos.length <= 4) {
    return digitos;
  }
  if (digitos.length <= 6) {
    return `${digitos.slice(0, 4)}-${digitos.slice(4)}`;
  }
  return `${digitos.slice(0, 4)}-${digitos.slice(4, 6)}-${digitos.slice(6)}`;
}

const esquemaApodo = z
  .string()
  .trim()
  .min(2, 'autenticacion.errores.apodo')
  .max(30, 'autenticacion.errores.apodo');

const esquemaCorreo = z
  .string()
  .trim()
  .min(1, 'autenticacion.errores.correo')
  .email('autenticacion.errores.correo');

const esquemaPassword = z
  .string()
  .min(8, 'autenticacion.errores.password')
  .max(72, 'autenticacion.errores.password');

const esquemaFechaNacimiento = z
  .string()
  .refine((valor) => esFechaValida(valor), 'autenticacion.errores.fecha')
  .refine((valor) => esMayorDeEdad(valor), 'autenticacion.errores.menorEdad');

export const esquemaInicioSesion = z.object({
  correo: esquemaCorreo,
  password: z.string().min(1, 'autenticacion.errores.passwordObligatoria'),
});

export type DatosInicioSesion = z.infer<typeof esquemaInicioSesion>;

export const esquemaRegistro = z
  .object({
    apodo: esquemaApodo,
    correo: esquemaCorreo,
    password: esquemaPassword,
    confirmarPassword: z.string().min(1, 'autenticacion.errores.confirmarPassword'),
    fechaNacimiento: esquemaFechaNacimiento,
  })
  .refine((datos) => datos.password === datos.confirmarPassword, {
    path: ['confirmarPassword'],
    message: 'autenticacion.errores.passwordNoCoincide',
  });

export type DatosRegistro = z.infer<typeof esquemaRegistro>;

export const esquemaConsentimiento = z.object({
  apodo: esquemaApodo,
  fechaNacimiento: esquemaFechaNacimiento,
  aceptaConsentimiento: z
    .boolean()
    .refine((valor) => valor === true, 'autenticacion.errores.consentimiento'),
});

export type DatosConsentimiento = z.infer<typeof esquemaConsentimiento>;
