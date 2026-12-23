export const colores = {
  paper: '#FAF5EB',
  background: '#FFF8F6',
  surface: '#FFFFFF',
  surfaceSuave: '#FFF0EE',
  ink: '#251916',
  inkSuave: '#58413C',
  outline: '#8C716B',
  outlineVariante: '#E0BFB9',

  primary: '#A6331B',
  primaryContainer: '#C84B31',
  onPrimary: '#FFFFFF',
  secondary: '#8C4D3F',
  secondaryContainer: '#FEAD9B',
  onSecondaryContainer: '#793E31',
  tertiary: '#00647D',
  tertiaryContainer: '#007F9D',
  onTertiary: '#FFFFFF',

  tagRol: '#EDE9FE',
  tagMesa: '#FEF3C7',
  tagTcg: '#CCFBF1',

  success: '#15803D',
  warning: '#B45309',
  error: '#BA1A1A',
  errorContainer: '#FFDAD6',
  onErrorContainer: '#93000A',

  /** Paleta oscura definida en el sistema de diseno; se aplicara despues del MVP. */
  dark: {
    background: '#1C110E',
    surface: '#291D1A',
    primary: '#FFB4A4',
    onBackground: '#F5DDD9',
  },
} as const;

export type ColorTema = keyof typeof colores;
