import {
  anadirJuegoSinDuplicar,
  esquemaEditarPerfil,
  esquemaNuevoJuego,
  esquemaOnboarding,
  existeJuego,
  quitarJuegoDeLista,
  type DatosOnboarding,
} from '@/funciones/perfil/utilidades/validacion';

const datosValidos: DatosOnboarding = {
  apodo: 'Lulu',
  biografia: 'Me encantan los juegos de rol narrativo.',
  zonaAproximada: 'Madrid - Centro',
  tiposJuego: ['rol', 'mesa'],
  modalidad: 'ambas',
  disponibilidad: ['viernes_tarde', 'sabados'],
  radioBusquedaKm: 25,
  rolHabitual: 'jugador',
  ambienteBuscado: ['risa_casual'],
  claseDnd: 'maga_estratega',
  juegosTengo: [{ nombreJuego: 'D&D 5e', tipo: 'rol' }],
  juegosQuieroProbar: [{ nombreJuego: 'Root', tipo: 'mesa' }],
};

describe('validacion del perfil y onboarding', () => {
  it('acepta un onboarding completo y valido', () => {
    expect(esquemaOnboarding.safeParse(datosValidos).success).toBe(true);
  });

  it('rechaza el onboarding si faltan categorias, ambiente o disponibilidad', () => {
    const sinCategorias = esquemaOnboarding.safeParse({
      ...datosValidos,
      tiposJuego: [],
    });
    expect(sinCategorias.success).toBe(false);
    if (!sinCategorias.success) {
      expect(sinCategorias.error.issues[0]?.message).toBe(
        'perfil.errores.tiposJuego',
      );
    }

    const sinAmbiente = esquemaOnboarding.safeParse({
      ...datosValidos,
      ambienteBuscado: [],
    });
    expect(sinAmbiente.success).toBe(false);

    const sinDisponibilidad = esquemaOnboarding.safeParse({
      ...datosValidos,
      disponibilidad: [],
    });
    expect(sinDisponibilidad.success).toBe(false);
  });

  it('rechaza zona corta, radio fuera de rango y biografia larga', () => {
    expect(
      esquemaOnboarding.safeParse({ ...datosValidos, zonaAproximada: 'A' }).success,
    ).toBe(false);
    expect(
      esquemaOnboarding.safeParse({ ...datosValidos, radioBusquedaKm: 1 }).success,
    ).toBe(false);
    expect(
      esquemaOnboarding.safeParse({ ...datosValidos, radioBusquedaKm: 51 }).success,
    ).toBe(false);
    expect(
      esquemaOnboarding.safeParse({ ...datosValidos, biografia: 'x'.repeat(181) })
        .success,
    ).toBe(false);
  });

  it('valida la ficha editable con nivel incluido', () => {
    const resultado = esquemaEditarPerfil.safeParse({
      ...datosValidos,
      nivel: 'intermedio',
    });
    expect(resultado.success).toBe(true);
    expect(
      esquemaEditarPerfil.safeParse({ ...datosValidos, nivel: 'experto' }).success,
    ).toBe(false);
  });

  it('valida el nombre de un juego nuevo', () => {
    expect(
      esquemaNuevoJuego.safeParse({ nombreJuego: 'Catan', tipo: 'mesa' }).success,
    ).toBe(true);
    expect(
      esquemaNuevoJuego.safeParse({ nombreJuego: '   ', tipo: 'mesa' }).success,
    ).toBe(false);
  });

  it('evita duplicados al anadir y permite quitar juegos', () => {
    const inicial = [{ nombreJuego: 'Catan', tipo: 'mesa' }];
    expect(existeJuego(inicial, { nombreJuego: 'catan', tipo: 'mesa' })).toBe(true);
    expect(existeJuego(inicial, { nombreJuego: 'Catan', tipo: 'rol' })).toBe(false);

    const sinDuplicar = anadirJuegoSinDuplicar(inicial, {
      nombreJuego: 'Catan',
      tipo: 'mesa',
    });
    expect(sinDuplicar).toHaveLength(1);

    const conOtro = anadirJuegoSinDuplicar(inicial, {
      nombreJuego: 'Root',
      tipo: 'mesa',
    });
    expect(conOtro).toHaveLength(2);

    const quitado = quitarJuegoDeLista(conOtro, { nombreJuego: 'root', tipo: 'mesa' });
    expect(quitado).toEqual(inicial);
  });
});
