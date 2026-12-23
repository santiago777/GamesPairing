export type TipoJuego = 'mesa' | 'rol' | 'tcg';
export type NivelJugador = 'principiante' | 'intermedio' | 'avanzado';
export type ModalidadJuego = 'presencial' | 'online' | 'ambas';
export type TipoInteraccion = 'aceptar' | 'descartar';
export type RolHabitual = 'jugador' | 'master' | 'ambos';
export type AmbienteBusqueda =
  | 'risa_casual'
  | 'rol_narrativo'
  | 'estrategia_dura'
  | 'novatos_bienvenidos';
export type ClaseDnd = 'maga_estratega' | 'paladin' | 'picaro' | 'bardo';
export type ListaJuego = 'tengo' | 'quiero_probar';
export type MotivoDenuncia =
  | 'acoso'
  | 'spam'
  | 'contenido_inapropiado'
  | 'menor_de_edad'
  | 'suplantacion'
  | 'otro';
export type EstadoDenuncia = 'pendiente' | 'en_revision' | 'resuelta' | 'descartada';

export interface Perfil {
  id: string;
  apodo: string;
  avatar_url: string | null;
  biografia: string | null;
  idiomas: string[];
  tipos_juego: TipoJuego[];
  nivel: NivelJugador;
  modalidad: ModalidadJuego;
  disponibilidad: string[];
  zona_aproximada: string | null;
  rol_habitual: RolHabitual | null;
  ambiente_buscado: AmbienteBusqueda[];
  clase_dnd: ClaseDnd | null;
  radio_busqueda_km: number;
  perfil_completo: boolean;
  creado_en: string;
  actualizado_en: string;
}

export interface PerfilDescubrir {
  id: string;
  apodo: string;
  avatar_url: string | null;
  biografia: string | null;
  idiomas: string[];
  tipos_juego: TipoJuego[];
  nivel: NivelJugador;
  modalidad: ModalidadJuego;
  disponibilidad: string[];
  zona_aproximada: string | null;
  distancia_km_redondeada: number | null;
}

export interface DatosPrivadosUsuario {
  usuario_id: string;
  fecha_nacimiento: string;
  creado_en: string;
  actualizado_en: string;
}

export interface UbicacionAproximada {
  usuario_id: string;
  lat_redondeada: number;
  lon_redondeada: number;
  actualizado_en: string;
}

export interface JuegoFavorito {
  id: string;
  usuario_id: string;
  nombre_juego: string;
  tipo: TipoJuego;
  lista: ListaJuego;
  creado_en: string;
}

export interface Interaccion {
  id: string;
  origen_id: string;
  destino_id: string;
  decision: TipoInteraccion;
  creado_en: string;
}

export interface Coincidencia {
  id: string;
  usuario_a_id: string;
  usuario_b_id: string;
  activa: boolean;
  creado_en: string;
}

export interface Mensaje {
  id: string;
  coincidencia_id: string;
  autor_id: string;
  contenido: string;
  creado_en: string;
}

export interface Bloqueo {
  id: string;
  bloqueador_id: string;
  bloqueado_id: string;
  creado_en: string;
}

export interface Denuncia {
  id: string;
  denunciante_id: string;
  denunciado_id: string;
  mensaje_id: string | null;
  motivo: MotivoDenuncia;
  detalles: string | null;
  estado: EstadoDenuncia;
  creado_en: string;
}

export interface ConsentimientoRgpd {
  id: string;
  usuario_id: string;
  version_politica: string;
  aceptado_en: string;
}
