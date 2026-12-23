import type {
  AmbienteBusqueda,
  ClaseDnd,
  ListaJuego,
  ModalidadJuego,
  NivelJugador,
  RolHabitual,
  TipoJuego,
} from '@/compartido/tipos/base-datos';

export const TIPOS_JUEGO = ['mesa', 'rol', 'tcg'] as const satisfies readonly TipoJuego[];
export const MODALIDADES = ['presencial', 'online', 'ambas'] as const satisfies readonly ModalidadJuego[];
export const NIVELES = ['principiante', 'intermedio', 'avanzado'] as const satisfies readonly NivelJugador[];
export const DISPONIBILIDADES = [
  'entre_semana',
  'viernes_tarde',
  'sabados',
  'domingos',
] as const;
export type Disponibilidad = (typeof DISPONIBILIDADES)[number];

export const ROLES_HABITUALES = ['jugador', 'master', 'ambos'] as const satisfies readonly RolHabitual[];
export const AMBIENTES_BUSCADOS = [
  'risa_casual',
  'rol_narrativo',
  'estrategia_dura',
  'novatos_bienvenidos',
] as const satisfies readonly AmbienteBusqueda[];
export const CLASES_DND = [
  'maga_estratega',
  'paladin',
  'picaro',
  'bardo',
] as const satisfies readonly ClaseDnd[];

export const LISTAS_JUEGO = ['tengo', 'quiero_probar'] as const satisfies readonly ListaJuego[];

export const RADIO_MIN_KM = 2;
export const RADIO_MAX_KM = 50;
export const RADIO_DEFECTO_KM = 25;
export const MAX_BIOGRAFIA = 180;

export interface JuegoSeleccionado {
  nombreJuego: string;
  tipo: TipoJuego;
}

export interface JuegoCatalogo extends JuegoSeleccionado {
  claveTraduccion: string;
}

/** Titulos populares sugeridos en el onboarding y en la edicion de ficha. */
export const CATALOGO_JUEGOS: readonly JuegoCatalogo[] = [
  { nombreJuego: 'D&D 5e', tipo: 'rol', claveTraduccion: 'perfil.catalogo.dnd5e' },
  { nombreJuego: 'Catan', tipo: 'mesa', claveTraduccion: 'perfil.catalogo.catan' },
  {
    nombreJuego: 'Magic: Commander',
    tipo: 'tcg',
    claveTraduccion: 'perfil.catalogo.magicCommander',
  },
  {
    nombreJuego: 'La Llamada de Cthulhu',
    tipo: 'rol',
    claveTraduccion: 'perfil.catalogo.cthulhu',
  },
  {
    nombreJuego: 'Terraforming Mars',
    tipo: 'mesa',
    claveTraduccion: 'perfil.catalogo.terraformingMars',
  },
  { nombreJuego: 'Pokémon TCG', tipo: 'tcg', claveTraduccion: 'perfil.catalogo.pokemonTcg' },
];

/** Titulos sugeridos para "quiero probar" en el onboarding. */
export const CATALOGO_QUIERO_PROBAR: readonly JuegoCatalogo[] = [
  { nombreJuego: 'Root', tipo: 'mesa', claveTraduccion: 'perfil.catalogo.root' },
  {
    nombreJuego: 'Dune Imperium',
    tipo: 'mesa',
    claveTraduccion: 'perfil.catalogo.duneImperium',
  },
  {
    nombreJuego: 'Pathfinder 2e',
    tipo: 'rol',
    claveTraduccion: 'perfil.catalogo.pathfinder2e',
  },
];
