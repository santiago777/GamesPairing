import * as Localization from 'expo-localization';

import { obtenerIdiomaDispositivo, resolverIdioma } from '@/i18n/configuracion';
import en from '@/i18n/en.json';
import es from '@/i18n/es.json';

function obtenerClavesPlanas(objeto: Record<string, unknown>, prefijo = ''): string[] {
  return Object.entries(objeto)
    .flatMap(([clave, valor]) => {
      const ruta = prefijo ? `${prefijo}.${clave}` : clave;
      if (typeof valor === 'object' && valor !== null && !Array.isArray(valor)) {
        return obtenerClavesPlanas(valor as Record<string, unknown>, ruta);
      }
      return [ruta];
    })
    .sort();
}

describe('configuracion i18n', () => {
  const getLocalesMock = Localization.getLocales as jest.Mock;

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('selecciona espanol cuando el idioma del dispositivo es es', () => {
    getLocalesMock.mockReturnValue([{ languageCode: 'es', languageTag: 'es-ES' }]);
    expect(obtenerIdiomaDispositivo()).toBe('es');
  });

  it('selecciona ingles cuando el idioma del dispositivo es en', () => {
    getLocalesMock.mockReturnValue([{ languageCode: 'en', languageTag: 'en-US' }]);
    expect(obtenerIdiomaDispositivo()).toBe('en');
  });

  it('selecciona ingles por defecto cuando el dispositivo usa otro idioma', () => {
    getLocalesMock.mockReturnValue([{ languageCode: 'fr', languageTag: 'fr-FR' }]);
    expect(obtenerIdiomaDispositivo()).toBe('en');
  });

  it('respeta la preferencia manual frente al idioma del dispositivo', () => {
    getLocalesMock.mockReturnValue([{ languageCode: 'es', languageTag: 'es-ES' }]);
    expect(resolverIdioma('en')).toBe('en');
    expect(resolverIdioma('es')).toBe('es');
    expect(resolverIdioma('automatico')).toBe('es');
  });

  it('mantiene exactamente las mismas claves en es.json y en.json', () => {
    const clavesEs = obtenerClavesPlanas(es);
    const clavesEn = obtenerClavesPlanas(en);
    expect(clavesEs).toEqual(clavesEn);
  });
});
