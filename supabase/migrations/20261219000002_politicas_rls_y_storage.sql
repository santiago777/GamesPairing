-- Politicas Row Level Security (RLS) y Storage para GamesPairing
-- Todas las politicas usan TO authenticated y (select auth.uid()), nunca auth.role().

-- 0. Funcion auxiliar para comprobar bloqueos en ambos sentidos.
-- Es SECURITY DEFINER para poder ver los bloqueos donde el usuario es el bloqueado
-- (la politica de bloqueos solo le deja ver los que el mismo ha creado).
create or replace function public.hay_bloqueo_entre(
  p_usuario_uno uuid,
  p_usuario_dos uuid
)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.bloqueos b
    where (b.bloqueador_id = p_usuario_uno and b.bloqueado_id = p_usuario_dos)
       or (b.bloqueador_id = p_usuario_dos and b.bloqueado_id = p_usuario_uno)
  );
$$;

revoke execute on function public.hay_bloqueo_entre(uuid, uuid) from public;
grant execute on function public.hay_bloqueo_entre(uuid, uuid) to authenticated;

-- 1. Activar RLS en todas las tablas publicas
alter table public.perfiles enable row level security;
alter table public.datos_privados_usuario enable row level security;
alter table public.ubicaciones_aproximadas enable row level security;
alter table public.juegos_favoritos enable row level security;
alter table public.interacciones enable row level security;
alter table public.coincidencias enable row level security;
alter table public.mensajes enable row level security;
alter table public.bloqueos enable row level security;
alter table public.denuncias enable row level security;
alter table public.consentimientos_rgpd enable row level security;

-- 2. Politicas para perfiles
-- Cada usuario ve su perfil y perfiles de terceros si no existe bloqueo mutuo.
create policy "perfiles_select_sin_bloqueo"
  on public.perfiles
  for select
  to authenticated
  using (
    id = (select auth.uid())
    or (
      perfil_completo = true
      and not public.hay_bloqueo_entre((select auth.uid()), id)
    )
  );

create policy "perfiles_insert_propio"
  on public.perfiles
  for insert
  to authenticated
  with check (id = (select auth.uid()));

create policy "perfiles_update_propio"
  on public.perfiles
  for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

create policy "perfiles_delete_propio"
  on public.perfiles
  for delete
  to authenticated
  using (id = (select auth.uid()));

-- 3. Politicas para datos_privados_usuario (solo dueno)
create policy "datos_privados_select_propio"
  on public.datos_privados_usuario
  for select
  to authenticated
  using (usuario_id = (select auth.uid()));

create policy "datos_privados_insert_propio"
  on public.datos_privados_usuario
  for insert
  to authenticated
  with check (usuario_id = (select auth.uid()));

create policy "datos_privados_update_propio"
  on public.datos_privados_usuario
  for update
  to authenticated
  using (usuario_id = (select auth.uid()))
  with check (usuario_id = (select auth.uid()));

create policy "datos_privados_delete_propio"
  on public.datos_privados_usuario
  for delete
  to authenticated
  using (usuario_id = (select auth.uid()));

-- 4. Politicas para ubicaciones_aproximadas (solo dueno)
create policy "ubicaciones_select_propia"
  on public.ubicaciones_aproximadas
  for select
  to authenticated
  using (usuario_id = (select auth.uid()));

create policy "ubicaciones_insert_propia"
  on public.ubicaciones_aproximadas
  for insert
  to authenticated
  with check (usuario_id = (select auth.uid()));

create policy "ubicaciones_update_propia"
  on public.ubicaciones_aproximadas
  for update
  to authenticated
  using (usuario_id = (select auth.uid()))
  with check (usuario_id = (select auth.uid()));

create policy "ubicaciones_delete_propia"
  on public.ubicaciones_aproximadas
  for delete
  to authenticated
  using (usuario_id = (select auth.uid()));

-- 5. Politicas para juegos_favoritos
create policy "juegos_favoritos_select_sin_bloqueo"
  on public.juegos_favoritos
  for select
  to authenticated
  using (
    usuario_id = (select auth.uid())
    or not public.hay_bloqueo_entre((select auth.uid()), usuario_id)
  );

create policy "juegos_favoritos_insert_propio"
  on public.juegos_favoritos
  for insert
  to authenticated
  with check (usuario_id = (select auth.uid()));

create policy "juegos_favoritos_update_propio"
  on public.juegos_favoritos
  for update
  to authenticated
  using (usuario_id = (select auth.uid()))
  with check (usuario_id = (select auth.uid()));

create policy "juegos_favoritos_delete_propio"
  on public.juegos_favoritos
  for delete
  to authenticated
  using (usuario_id = (select auth.uid()));

-- 6. Politicas para interacciones (solo el origen gestiona sus propias decisiones)
create policy "interacciones_select_propia"
  on public.interacciones
  for select
  to authenticated
  using (origen_id = (select auth.uid()));

create policy "interacciones_insert_propia"
  on public.interacciones
  for insert
  to authenticated
  with check (
    origen_id = (select auth.uid())
    and destino_id <> (select auth.uid())
    and not public.hay_bloqueo_entre((select auth.uid()), destino_id)
  );

create policy "interacciones_update_propia"
  on public.interacciones
  for update
  to authenticated
  using (origen_id = (select auth.uid()))
  with check (
    origen_id = (select auth.uid())
    and not public.hay_bloqueo_entre((select auth.uid()), destino_id)
  );

-- 7. Politicas para coincidencias (solo participantes activos)
-- La creacion y desactivacion se realizan mediante triggers internos.
create policy "coincidencias_select_participante"
  on public.coincidencias
  for select
  to authenticated
  using (
    activa = true
    and (
      usuario_a_id = (select auth.uid())
      or usuario_b_id = (select auth.uid())
    )
  );

-- 8. Politicas para mensajes (solo en coincidencia activa y sin bloqueo mutuo)
create policy "mensajes_select_participante"
  on public.mensajes
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.coincidencias c
      where c.id = public.mensajes.coincidencia_id
        and c.activa = true
        and (
          c.usuario_a_id = (select auth.uid())
          or c.usuario_b_id = (select auth.uid())
        )
        and not public.hay_bloqueo_entre(c.usuario_a_id, c.usuario_b_id)
    )
  );

create policy "mensajes_insert_participante"
  on public.mensajes
  for insert
  to authenticated
  with check (
    autor_id = (select auth.uid())
    and exists (
      select 1
      from public.coincidencias c
      where c.id = public.mensajes.coincidencia_id
        and c.activa = true
        and (
          c.usuario_a_id = (select auth.uid())
          or c.usuario_b_id = (select auth.uid())
        )
        and not public.hay_bloqueo_entre(c.usuario_a_id, c.usuario_b_id)
    )
  );

-- 9. Politicas para bloqueos (solo el bloqueador ve y gestiona sus bloqueos)
create policy "bloqueos_select_propio"
  on public.bloqueos
  for select
  to authenticated
  using (bloqueador_id = (select auth.uid()));

create policy "bloqueos_insert_propio"
  on public.bloqueos
  for insert
  to authenticated
  with check (
    bloqueador_id = (select auth.uid())
    and bloqueado_id <> (select auth.uid())
  );

create policy "bloqueos_delete_propio"
  on public.bloqueos
  for delete
  to authenticated
  using (bloqueador_id = (select auth.uid()));

-- 10. Politicas para denuncias (el usuario solo crea y consulta las suyas)
create policy "denuncias_select_propia"
  on public.denuncias
  for select
  to authenticated
  using (denunciante_id = (select auth.uid()));

create policy "denuncias_insert_propia"
  on public.denuncias
  for insert
  to authenticated
  with check (
    denunciante_id = (select auth.uid())
    and denunciado_id <> (select auth.uid())
  );

-- 11. Politicas para consentimientos_rgpd (solo dueno)
create policy "consentimientos_select_propio"
  on public.consentimientos_rgpd
  for select
  to authenticated
  using (usuario_id = (select auth.uid()));

create policy "consentimientos_insert_propio"
  on public.consentimientos_rgpd
  for insert
  to authenticated
  with check (usuario_id = (select auth.uid()));

-- 12. Bucket privado de avatares en Supabase Storage
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'avatares',
  'avatares',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

-- Politicas de storage.objects (upsert requiere INSERT + SELECT + UPDATE)
create policy "avatares_select_autenticados"
  on storage.objects
  for select
  to authenticated
  using (bucket_id = 'avatares');

create policy "avatares_insert_propio"
  on storage.objects
  for insert
  to authenticated
  with check (
    bucket_id = 'avatares'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "avatares_update_propio"
  on storage.objects
  for update
  to authenticated
  using (
    bucket_id = 'avatares'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'avatares'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "avatares_delete_propio"
  on storage.objects
  for delete
  to authenticated
  using (
    bucket_id = 'avatares'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
