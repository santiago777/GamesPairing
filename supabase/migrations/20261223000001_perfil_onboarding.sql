-- Columnas y tipos para el onboarding de 4 pasos y el perfil de jugador.
-- Reglas: identificadores en espanol sin tildes ni n; datos minimos RGPD.

-- 1. Tipos para el perfil del jugador
create type public.rol_habitual as enum ('jugador', 'master', 'ambos');
create type public.ambiente_busqueda as enum (
  'risa_casual',
  'rol_narrativo',
  'estrategia_dura',
  'novatos_bienvenidos'
);
create type public.clase_dnd as enum ('maga_estratega', 'paladin', 'picaro', 'bardo');
create type public.lista_juego as enum ('tengo', 'quiero_probar');

grant usage on type public.rol_habitual to authenticated;
grant usage on type public.ambiente_busqueda to authenticated;
grant usage on type public.clase_dnd to authenticated;
grant usage on type public.lista_juego to authenticated;

-- 2. Nuevas columnas de perfil (nullables hasta completar onboarding)
alter table public.perfiles
  add column rol_habitual public.rol_habitual,
  add column ambiente_buscado public.ambiente_busqueda[] not null default array[]::public.ambiente_busqueda[],
  add column clase_dnd public.clase_dnd,
  add column radio_busqueda_km integer not null default 25
    check (radio_busqueda_km between 2 and 50);

-- 3. Distinguir juegos que tengo de juegos que quiero probar
alter table public.juegos_favoritos
  drop constraint if exists juegos_favoritos_usuario_id_nombre_juego_tipo_key;

alter table public.juegos_favoritos
  add column lista public.lista_juego not null default 'tengo';

alter table public.juegos_favoritos
  add constraint juegos_favoritos_usuario_id_nombre_juego_tipo_lista_key
    unique (usuario_id, nombre_juego, tipo, lista);
