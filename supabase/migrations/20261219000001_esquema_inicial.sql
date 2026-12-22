-- Migracion inicial de GamesPairing (region UE)
-- Reglas: identificadores en espanol sin tildes ni n, minimos datos RGPD, +18 obligatorio.

-- 1. Tipos enumerados
create type public.tipo_juego as enum ('mesa', 'rol', 'tcg');
create type public.nivel_jugador as enum ('principiante', 'intermedio', 'avanzado');
create type public.modalidad_juego as enum ('presencial', 'online', 'ambas');
create type public.tipo_interaccion as enum ('aceptar', 'descartar');
create type public.motivo_denuncia as enum (
  'acoso',
  'spam',
  'contenido_inapropiado',
  'menor_de_edad',
  'suplantacion',
  'otro'
);
create type public.estado_denuncia as enum (
  'pendiente',
  'en_revision',
  'resuelta',
  'descartada'
);

-- 2. Funcion utilitaria para actualizar actualizado_en
create or replace function public.actualizar_fecha_modificacion()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.actualizado_en = now();
  return new;
end;
$$;

-- 3. Perfiles publicos de jugador (sin fecha de nacimiento ni coordenadas exactas)
create table public.perfiles (
  id uuid primary key references auth.users (id) on delete cascade,
  apodo text not null check (char_length(apodo) between 2 and 30),
  avatar_url text,
  biografia text check (biografia is null or char_length(biografia) <= 300),
  idiomas text[] not null default array['es']::text[],
  tipos_juego public.tipo_juego[] not null default array[]::public.tipo_juego[],
  nivel public.nivel_jugador not null default 'principiante',
  modalidad public.modalidad_juego not null default 'ambas',
  disponibilidad text[] not null default array[]::text[],
  zona_aproximada text check (zona_aproximada is null or char_length(zona_aproximada) <= 80),
  perfil_completo boolean not null default false,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);

create trigger trg_perfiles_actualizado_en
  before update on public.perfiles
  for each row
  execute function public.actualizar_fecha_modificacion();

-- 4. Datos privados de usuario (solo accesibles por el propio dueno)
create table public.datos_privados_usuario (
  usuario_id uuid primary key references auth.users (id) on delete cascade,
  fecha_nacimiento date not null,
  creado_en timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);

create trigger trg_datos_privados_actualizado_en
  before update on public.datos_privados_usuario
  for each row
  execute function public.actualizar_fecha_modificacion();

-- Verificacion obligatoria de mayoria de edad (+18)
create or replace function public.verificar_mayor_de_edad()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  if new.fecha_nacimiento > (current_date - interval '18 years')::date then
    raise exception 'El usuario debe ser mayor de 18 anos';
  end if;
  return new;
end;
$$;

create trigger trg_verificar_mayor_de_edad
  before insert or update of fecha_nacimiento on public.datos_privados_usuario
  for each row
  execute function public.verificar_mayor_de_edad();

-- 5. Ubicacion aproximada redondeada (nunca exacta; solo accesible por el dueno)
create table public.ubicaciones_aproximadas (
  usuario_id uuid primary key references public.perfiles (id) on delete cascade,
  lat_redondeada numeric(5, 2) not null check (lat_redondeada between -90 and 90),
  lon_redondeada numeric(5, 2) not null check (lon_redondeada between -180 and 180),
  actualizado_en timestamptz not null default now()
);

create trigger trg_ubicaciones_actualizado_en
  before update on public.ubicaciones_aproximadas
  for each row
  execute function public.actualizar_fecha_modificacion();

-- 6. Juegos favoritos por usuario
create table public.juegos_favoritos (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references public.perfiles (id) on delete cascade,
  nombre_juego text not null check (char_length(nombre_juego) between 1 and 80),
  tipo public.tipo_juego not null,
  creado_en timestamptz not null default now(),
  unique (usuario_id, nombre_juego, tipo)
);

create index idx_juegos_favoritos_usuario on public.juegos_favoritos (usuario_id);
create index idx_juegos_favoritos_tipo on public.juegos_favoritos (tipo);

-- 7. Interacciones (deslizar: aceptar / descartar)
create table public.interacciones (
  id uuid primary key default gen_random_uuid(),
  origen_id uuid not null references public.perfiles (id) on delete cascade,
  destino_id uuid not null references public.perfiles (id) on delete cascade,
  decision public.tipo_interaccion not null,
  creado_en timestamptz not null default now(),
  check (origen_id <> destino_id),
  unique (origen_id, destino_id)
);

create index idx_interacciones_origen on public.interacciones (origen_id);
create index idx_interacciones_destino on public.interacciones (destino_id, decision);

-- 8. Coincidencias mutuas (par ordenado usuario_a_id < usuario_b_id)
create table public.coincidencias (
  id uuid primary key default gen_random_uuid(),
  usuario_a_id uuid not null references public.perfiles (id) on delete cascade,
  usuario_b_id uuid not null references public.perfiles (id) on delete cascade,
  activa boolean not null default true,
  creado_en timestamptz not null default now(),
  check (usuario_a_id < usuario_b_id),
  unique (usuario_a_id, usuario_b_id)
);

create index idx_coincidencias_usuario_a on public.coincidencias (usuario_a_id) where activa = true;
create index idx_coincidencias_usuario_b on public.coincidencias (usuario_b_id) where activa = true;

-- 9. Mensajes de chat 1 a 1
create table public.mensajes (
  id uuid primary key default gen_random_uuid(),
  coincidencia_id uuid not null references public.coincidencias (id) on delete cascade,
  autor_id uuid not null references public.perfiles (id) on delete cascade,
  contenido text not null check (char_length(trim(contenido)) between 1 and 2000),
  creado_en timestamptz not null default now()
);

create index idx_mensajes_coincidencia_fecha on public.mensajes (coincidencia_id, creado_en desc);

-- 10. Bloqueos entre usuarios
create table public.bloqueos (
  id uuid primary key default gen_random_uuid(),
  bloqueador_id uuid not null references public.perfiles (id) on delete cascade,
  bloqueado_id uuid not null references public.perfiles (id) on delete cascade,
  creado_en timestamptz not null default now(),
  check (bloqueador_id <> bloqueado_id),
  unique (bloqueador_id, bloqueado_id)
);

create index idx_bloqueos_bloqueador on public.bloqueos (bloqueador_id);
create index idx_bloqueos_bloqueado on public.bloqueos (bloqueado_id);

-- 11. Denuncias de usuarios o mensajes
create table public.denuncias (
  id uuid primary key default gen_random_uuid(),
  denunciante_id uuid not null references public.perfiles (id) on delete cascade,
  denunciado_id uuid not null references public.perfiles (id) on delete cascade,
  mensaje_id uuid references public.mensajes (id) on delete set null,
  motivo public.motivo_denuncia not null,
  detalles text check (detalles is null or char_length(detalles) <= 1000),
  estado public.estado_denuncia not null default 'pendiente',
  creado_en timestamptz not null default now(),
  check (denunciante_id <> denunciado_id)
);

create index idx_denuncias_denunciante on public.denuncias (denunciante_id);
create index idx_denuncias_estado on public.denuncias (estado);

-- 12. Registro de consentimiento RGPD
create table public.consentimientos_rgpd (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid not null references auth.users (id) on delete cascade,
  version_politica text not null check (char_length(version_politica) between 1 and 32),
  aceptado_en timestamptz not null default now(),
  unique (usuario_id, version_politica)
);

create index idx_consentimientos_usuario on public.consentimientos_rgpd (usuario_id);

-- 13. Esquema privado para funciones privilegiadas internas
create schema if not exists interno;
revoke all on schema interno from public;

create or replace function interno.procesar_coincidencia_mutua()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_usuario_a uuid;
  v_usuario_b uuid;
  v_hay_bloqueo boolean;
  v_aceptacion_reciproca boolean;
begin
  if new.decision <> 'aceptar' then
    return new;
  end if;

  select exists (
    select 1
    from public.bloqueos b
    where (b.bloqueador_id = new.origen_id and b.bloqueado_id = new.destino_id)
       or (b.bloqueador_id = new.destino_id and b.bloqueado_id = new.origen_id)
  ) into v_hay_bloqueo;

  if v_hay_bloqueo then
    return new;
  end if;

  select exists (
    select 1
    from public.interacciones i
    where i.origen_id = new.destino_id
      and i.destino_id = new.origen_id
      and i.decision = 'aceptar'
  ) into v_aceptacion_reciproca;

  if v_aceptacion_reciproca then
    v_usuario_a := least(new.origen_id, new.destino_id);
    v_usuario_b := greatest(new.origen_id, new.destino_id);

    insert into public.coincidencias (usuario_a_id, usuario_b_id, activa)
    values (v_usuario_a, v_usuario_b, true)
    on conflict (usuario_a_id, usuario_b_id)
    do update set activa = true;
  end if;

  return new;
end;
$$;

create trigger trg_interacciones_coincidencia
  after insert or update of decision on public.interacciones
  for each row
  execute function interno.procesar_coincidencia_mutua();

create or replace function interno.desactivar_coincidencia_por_bloqueo()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.coincidencias
  set activa = false
  where usuario_a_id = least(new.bloqueador_id, new.bloqueado_id)
    and usuario_b_id = greatest(new.bloqueador_id, new.bloqueado_id);

  return new;
end;
$$;

create trigger trg_bloqueos_desactivar_coincidencia
  after insert on public.bloqueos
  for each row
  execute function interno.desactivar_coincidencia_por_bloqueo();

-- 14. Funcion segura para descubrir perfiles con distancia redondeada (nunca coordenadas exactas)
create or replace function public.buscar_perfiles_descubrir(
  p_modalidad public.modalidad_juego default null,
  p_tipo_juego public.tipo_juego default null,
  p_distancia_max_km integer default null,
  p_limite integer default 20
)
returns table (
  id uuid,
  apodo text,
  avatar_url text,
  biografia text,
  idiomas text[],
  tipos_juego public.tipo_juego[],
  nivel public.nivel_jugador,
  modalidad public.modalidad_juego,
  disponibilidad text[],
  zona_aproximada text,
  distancia_km_redondeada integer
)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_usuario_id uuid := auth.uid();
  v_lat_propia numeric(5, 2);
  v_lon_propia numeric(5, 2);
begin
  if v_usuario_id is null then
    raise exception 'No autenticado';
  end if;

  select u.lat_redondeada, u.lon_redondeada
    into v_lat_propia, v_lon_propia
  from public.ubicaciones_aproximadas u
  where u.usuario_id = v_usuario_id;

  return query
  select
    p.id,
    p.apodo,
    p.avatar_url,
    p.biografia,
    p.idiomas,
    p.tipos_juego,
    p.nivel,
    p.modalidad,
    p.disponibilidad,
    p.zona_aproximada,
    case
      when v_lat_propia is not null
        and v_lon_propia is not null
        and u.lat_redondeada is not null
        and u.lon_redondeada is not null
      then greatest(
        1,
        round(
          (
            6371 * acos(
              least(1.0, greatest(-1.0,
                cos(radians(v_lat_propia::double precision))
                * cos(radians(u.lat_redondeada::double precision))
                * cos(radians((u.lon_redondeada - v_lon_propia)::double precision))
                + sin(radians(v_lat_propia::double precision))
                * sin(radians(u.lat_redondeada::double precision))
              ))
            )
          ) / 5.0
        )::integer * 5
      )
      else null
    end as distancia_km_redondeada
  from public.perfiles p
  left join public.ubicaciones_aproximadas u on u.usuario_id = p.id
  where p.id <> v_usuario_id
    and p.perfil_completo = true
    and not exists (
      select 1
      from public.interacciones i
      where i.origen_id = v_usuario_id
        and i.destino_id = p.id
    )
    and not exists (
      select 1
      from public.bloqueos b
      where (b.bloqueador_id = v_usuario_id and b.bloqueado_id = p.id)
         or (b.bloqueador_id = p.id and b.bloqueado_id = v_usuario_id)
    )
    and (p_modalidad is null or p.modalidad = 'ambas' or p.modalidad = p_modalidad)
    and (p_tipo_juego is null or p_tipo_juego = any(p.tipos_juego))
    and (
      p_distancia_max_km is null
      or (
        v_lat_propia is not null
        and v_lon_propia is not null
        and u.lat_redondeada is not null
        and u.lon_redondeada is not null
        and (
          6371 * acos(
            least(1.0, greatest(-1.0,
              cos(radians(v_lat_propia::double precision))
              * cos(radians(u.lat_redondeada::double precision))
              * cos(radians((u.lon_redondeada - v_lon_propia)::double precision))
              + sin(radians(v_lat_propia::double precision))
              * sin(radians(u.lat_redondeada::double precision))
            ))
          )
        ) <= p_distancia_max_km
      )
    )
  order by p.actualizado_en desc
  limit least(greatest(p_limite, 1), 50);
end;
$$;

revoke execute on function public.buscar_perfiles_descubrir(public.modalidad_juego, public.tipo_juego, integer, integer) from public;
grant execute on function public.buscar_perfiles_descubrir(public.modalidad_juego, public.tipo_juego, integer, integer) to authenticated;

-- 15. Habilitar Realtime para mensajes y coincidencias
alter publication supabase_realtime add table public.mensajes;
alter publication supabase_realtime add table public.coincidencias;
