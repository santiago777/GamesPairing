-- Pruebas pgTAP de politicas RLS y reglas de seguridad para GamesPairing.
-- Ejecutar con `supabase test db` cuando este levantado Supabase local (Docker) o en un entorno de pruebas.

begin;

-- pgtap se instala dentro de esta transaccion (el rollback final lo deshace)
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;

select plan(17);

-- Crear usuarios de prueba en auth.users
insert into auth.users (id, email)
values
  ('11111111-1111-1111-1111-111111111111', 'ana@ejemplo.com'),
  ('22222222-2222-2222-2222-222222222222', 'bruno@ejemplo.com'),
  ('33333333-3333-3333-3333-333333333333', 'carla@ejemplo.com');

-- 1. Crear perfiles base
insert into public.perfiles (id, apodo, perfil_completo)
values
  ('11111111-1111-1111-1111-111111111111', 'Ana', true),
  ('22222222-2222-2222-2222-222222222222', 'Bruno', true),
  ('33333333-3333-3333-3333-333333333333', 'Carla', true);

-- 2. Verificar que un menor de 18 anos no puede registrarse en datos_privados_usuario
select throws_ok(
  $$
    insert into public.datos_privados_usuario (usuario_id, fecha_nacimiento)
    values ('11111111-1111-1111-1111-111111111111', (current_date - interval '17 years')::date)
  $$,
  'El usuario debe ser mayor de 18 anos',
  'Rechaza fecha de nacimiento de menor de 18 anos'
);

insert into public.datos_privados_usuario (usuario_id, fecha_nacimiento)
values
  ('11111111-1111-1111-1111-111111111111', '1995-05-10'),
  ('22222222-2222-2222-2222-222222222222', '1992-08-20');

insert into public.ubicaciones_aproximadas (usuario_id, lat_redondeada, lon_redondeada)
values
  ('11111111-1111-1111-1111-111111111111', 40.42, -3.70),
  ('22222222-2222-2222-2222-222222222222', 40.45, -3.68);

insert into public.consentimientos_rgpd (usuario_id, version_politica)
values ('11111111-1111-1111-1111-111111111111', '1.0');

insert into public.juegos_favoritos (usuario_id, nombre_juego, tipo)
values ('11111111-1111-1111-1111-111111111111', 'Catan', 'mesa');

insert into public.juegos_favoritos (usuario_id, nombre_juego, tipo, lista)
values ('11111111-1111-1111-1111-111111111111', 'Catan', 'mesa', 'quiero_probar');

-- Simular sesion de Bruno
set local role authenticated;
set local request.jwt.claims = '{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated"}';

-- 3. Bruno no puede leer la fecha de nacimiento de Ana
select is(
  (select count(*)::int from public.datos_privados_usuario where usuario_id = '11111111-1111-1111-1111-111111111111'),
  0,
  'Un usuario no puede leer datos_privados_usuario de otro'
);

-- 4. Bruno no puede leer la ubicacion aproximada de Ana
select is(
  (select count(*)::int from public.ubicaciones_aproximadas where usuario_id = '11111111-1111-1111-1111-111111111111'),
  0,
  'Un usuario no puede leer ubicaciones_aproximadas de otro'
);

-- 5. Bruno no puede leer consentimientos RGPD de Ana
select is(
  (select count(*)::int from public.consentimientos_rgpd where usuario_id = '11111111-1111-1111-1111-111111111111'),
  0,
  'Un usuario no puede leer consentimientos_rgpd de otro'
);

-- 6. Bruno no puede suplantar a Ana en interacciones
select throws_ok(
  $$
    insert into public.interacciones (origen_id, destino_id, decision)
    values ('11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333', 'aceptar')
  $$,
  '42501',
  null,
  'Bloquea suplantacion de origen_id en interacciones'
);

-- Bruno acepta a Ana
insert into public.interacciones (origen_id, destino_id, decision)
values ('22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'aceptar');

-- 7. Sin aceptacion mutua no existe coincidencia
select is(
  (select count(*)::int from public.coincidencias),
  0,
  'No crea coincidencia con aceptacion unilateral'
);

-- Simular sesion de Ana y aceptar a Bruno
set local request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}';
insert into public.interacciones (origen_id, destino_id, decision)
values ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222', 'aceptar');

-- 8. Aceptacion mutua crea la coincidencia automaticamente
select is(
  (select count(*)::int from public.coincidencias where activa = true),
  1,
  'Crea coincidencia automaticamente tras aceptacion mutua'
);

-- Ana envia mensaje en la coincidencia
insert into public.mensajes (coincidencia_id, autor_id, contenido)
select id, '11111111-1111-1111-1111-111111111111', 'Hola, jugamos a Catan?'
from public.coincidencias
limit 1;

-- Simular sesion de Carla (tercera persona ajena)
set local request.jwt.claims = '{"sub":"33333333-3333-3333-3333-333333333333","role":"authenticated"}';

-- 9. Carla no puede leer mensajes ajenos
select is(
  (select count(*)::int from public.mensajes),
  0,
  'Un tercero sin coincidencia no puede leer mensajes'
);

-- Volver a Ana y bloquear a Bruno
set local request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}';
insert into public.bloqueos (bloqueador_id, bloqueado_id)
values ('11111111-1111-1111-1111-111111111111', '22222222-2222-2222-2222-222222222222');

-- Simular sesion de Bruno tras ser bloqueado
set local request.jwt.claims = '{"sub":"22222222-2222-2222-2222-222222222222","role":"authenticated"}';

-- 10. Bruno no ve el perfil de Ana tras el bloqueo
select is(
  (select count(*)::int from public.perfiles where id = '11111111-1111-1111-1111-111111111111'),
  0,
  'Un usuario bloqueado no ve el perfil del bloqueador'
);

-- 11. Bruno no ve mensajes de la coincidencia bloqueada
select is(
  (select count(*)::int from public.mensajes),
  0,
  'Un usuario bloqueado no puede leer mensajes de la coincidencia desactivada'
);

-- 12. Bruno no ve los juegos favoritos de Ana tras el bloqueo
select is(
  (select count(*)::int from public.juegos_favoritos where usuario_id = '11111111-1111-1111-1111-111111111111'),
  0,
  'Un usuario bloqueado no ve los juegos favoritos del bloqueador'
);

-- 13. Bruno no puede modificar su interaccion con Ana tras el bloqueo
select throws_ok(
  $$
    update public.interacciones
    set decision = 'descartar'
    where origen_id = '22222222-2222-2222-2222-222222222222'
      and destino_id = '11111111-1111-1111-1111-111111111111'
  $$,
  '42501',
  null,
  'Un usuario bloqueado no puede modificar interacciones con el bloqueador'
);

-- 14. Bruno no ve a Ana en el descubrimiento tras el bloqueo
select is(
  (select count(*)::int from public.buscar_perfiles_descubrir() d where d.id = '11111111-1111-1111-1111-111111111111'),
  0,
  'Un usuario bloqueado no ve al bloqueador en el descubrimiento'
);

-- Ana bloquea tambien a Carla para probar el filtro de descubrimiento sin interacciones previas
set local request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}';
insert into public.bloqueos (bloqueador_id, bloqueado_id)
values ('11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333');

-- Simular sesion de Carla, sin ninguna interaccion con Ana
set local request.jwt.claims = '{"sub":"33333333-3333-3333-3333-333333333333","role":"authenticated"}';

-- 15. Carla no ve a Ana al descubrir tras el bloqueo
select is(
  (select count(*)::int from public.buscar_perfiles_descubrir() d where d.id = '11111111-1111-1111-1111-111111111111'),
  0,
  'El bloqueo excluye al bloqueador del descubrimiento aunque no haya interacciones'
);

-- Volver a Ana: el bloqueo tambien oculta a Bruno en el otro sentido
set local request.jwt.claims = '{"sub":"11111111-1111-1111-1111-111111111111","role":"authenticated"}';

-- 16. Ana tampoco ve el perfil de Bruno
select is(
  (select count(*)::int from public.perfiles where id = '22222222-2222-2222-2222-222222222222'),
  0,
  'El bloqueo oculta el perfil en ambos sentidos'
);

-- 17. Ana conserva el mismo juego en tengo y quiero_probar
select is(
  (
    select count(*)::int
    from public.juegos_favoritos
    where usuario_id = '11111111-1111-1111-1111-111111111111'
      and nombre_juego = 'Catan'
      and tipo = 'mesa'
      and lista = 'quiero_probar'
  ),
  1,
  'Un juego puede estar en tengo y en quiero_probar a la vez'
);

-- 18. El perfil rechaza un radio de busqueda fuera de rango
select throws_ok(
  $$
    update public.perfiles
    set radio_busqueda_km = 1
    where id = '11111111-1111-1111-1111-111111111111'
  $$,
  '23514',
  null,
  'Rechaza radio de busqueda menor de 2 km'
);

select * from finish(true);
rollback;
