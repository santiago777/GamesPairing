import * as Localization from 'expo-localization';
import { createInstance } from 'i18next';
import { initReactI18next } from 'react-i18next';

import { NOMBRE_APP } from '@/compartido/constantes/marca';
import en from '@/i18n/en.json';
import es from '@/i18n/es.json';

export type IdiomaSoportado = 'es' | 'en';
export type PreferenciaIdioma = 'automatico' | IdiomaSoportado;

export const recursosTraduccion = {
  es: { translation: es },
  en: { translation: en },
} as const;

export const instanciaI18n = createInstance();

/**
 * Determina el idioma inicial segun la configuracion del dispositivo.
 * Si no es espanol ni ingles, devuelve ingles por defecto.
 */
export function obtenerIdiomaDispositivo(): IdiomaSoportado {
  const locales = Localization.getLocales();
  const codigo = locales[0]?.languageCode?.toLowerCase();

  if (codigo === 'es') {
    return 'es';
  }

  return 'en';
}

export function resolverIdioma(preferencia: PreferenciaIdioma): IdiomaSoportado {
  if (preferencia === 'automatico') {
    return obtenerIdiomaDispositivo();
  }

  return preferencia;
}

let inicializado = false;

export async function inicializarIdioma(
  preferencia: PreferenciaIdioma = 'automatico',
): Promise<IdiomaSoportado> {
  const idiomaObjetivo = resolverIdioma(preferencia);

  if (!inicializado && !instanciaI18n.isInitialized) {
    inicializado = true;
    await instanciaI18n.use(initReactI18next).init({
      resources: recursosTraduccion,
      lng: idiomaObjetivo,
      fallbackLng: 'en',
      interpolation: {
        escapeValue: false,
        defaultVariables: {
          nombreApp: NOMBRE_APP,
        },
      },
    });
  } else if (instanciaI18n.language !== idiomaObjetivo) {
    await instanciaI18n.changeLanguage(idiomaObjetivo);
  }

  return idiomaObjetivo;
}

export async function aplicarPreferenciaIdioma(
  preferencia: PreferenciaIdioma,
): Promise<IdiomaSoportado> {
  return inicializarIdioma(preferencia);
}
