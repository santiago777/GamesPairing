import {
  calcularEdad,
  esFechaValida,
  esMayorDeEdad,
  esquemaConsentimiento,
  esquemaInicioSesion,
  esquemaRegistro,
  formatearFechaEntrada,
} from '@/funciones/autenticacion/utilidades/validacion';

describe('validacion de autenticacion', () => {
  it('valida fechas reales y rechaza fechas imposibles', () => {
    expect(esFechaValida('2008-02-29')).toBe(true);
    expect(esFechaValida('2023-02-30')).toBe(false);
    expect(esFechaValida('2023-13-01')).toBe(false);
    expect(esFechaValida('22-12-2000')).toBe(false);
  });

  it('calcula la edad respetando el dia del cumpleanos', () => {
    const referencia = new Date(2026, 11, 22);
    expect(calcularEdad('2008-12-22', referencia)).toBe(18);
    expect(calcularEdad('2008-12-23', referencia)).toBe(17);
    expect(calcularEdad('2000-01-01', referencia)).toBe(26);
    expect(calcularEdad('fecha-invalida', referencia)).toBeNull();
  });

  it('exige al menos 18 anos', () => {
    const referencia = new Date(2026, 11, 22);
    expect(esMayorDeEdad('2008-12-22', referencia)).toBe(true);
    expect(esMayorDeEdad('2008-12-23', referencia)).toBe(false);
  });

  it('formatea los digitos de fecha como AAAA-MM-DD', () => {
    expect(formatearFechaEntrada('20001231')).toBe('2000-12-31');
    expect(formatearFechaEntrada('2000-12')).toBe('2000-12');
    expect(formatearFechaEntrada('abc20001231xyz')).toBe('2000-12-31');
  });

  it('acepta un registro valido de mayor de edad', () => {
    const resultado = esquemaRegistro.safeParse({
      apodo: 'Ana',
      correo: 'ana@ejemplo.com',
      password: 'secreto123',
      confirmarPassword: 'secreto123',
      fechaNacimiento: '1995-05-10',
    });
    expect(resultado.success).toBe(true);
  });

  it('rechaza registros de menores, correos invalidos y contrasenas distintas', () => {
    const menor = esquemaRegistro.safeParse({
      apodo: 'Ana',
      correo: 'ana@ejemplo.com',
      password: 'secreto123',
      confirmarPassword: 'secreto123',
      fechaNacimiento: '2015-05-10',
    });
    expect(menor.success).toBe(false);

    const distinta = esquemaRegistro.safeParse({
      apodo: 'Ana',
      correo: 'ana@ejemplo.com',
      password: 'secreto123',
      confirmarPassword: 'otra12345',
      fechaNacimiento: '1995-05-10',
    });
    expect(distinta.success).toBe(false);

    const correoInvalido = esquemaRegistro.safeParse({
      apodo: 'Ana',
      correo: 'no-es-correo',
      password: 'secreto123',
      confirmarPassword: 'secreto123',
      fechaNacimiento: '1995-05-10',
    });
    expect(correoInvalido.success).toBe(false);
  });

  it('valida el inicio de sesion y el consentimiento explicito', () => {
    expect(
      esquemaInicioSesion.safeParse({ correo: 'ana@ejemplo.com', password: 'secreto123' })
        .success,
    ).toBe(true);
    expect(esquemaInicioSesion.safeParse({ correo: '', password: '' }).success).toBe(false);

    expect(
      esquemaConsentimiento.safeParse({
        apodo: 'Ana',
        fechaNacimiento: '1995-05-10',
        aceptaConsentimiento: true,
      }).success,
    ).toBe(true);
    expect(
      esquemaConsentimiento.safeParse({
        apodo: 'Ana',
        fechaNacimiento: '1995-05-10',
        aceptaConsentimiento: false,
      }).success,
    ).toBe(false);
  });
});
