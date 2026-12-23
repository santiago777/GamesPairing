-- Datos de prueba para desarrollo y pruebas manuales (Fase 4/5).
-- NO ejecutar en produccion real con usuarios: crea cuentas de prueba con correo confirmado.
-- Contrasena comun de todas las cuentas: PruebaJuegos2026!
-- Reejecutable: no duplica usuarios ni juegos y actualiza los perfiles.

begin;

create temp table _gp_prueba (
  clave text primary key, correo text not null unique, apodo text not null, nacimiento date not null,
  zona text not null, lat numeric(5,2) not null, lon numeric(5,2) not null, idiomas text[] not null,
  tipos public.tipo_juego[] not null, nivel public.nivel_jugador not null, modalidad public.modalidad_juego not null,
  disponibilidad text[] not null, radio integer not null, rol public.rol_habitual not null,
  ambientes public.ambiente_busqueda[] not null, clase public.clase_dnd not null, biografia text not null
) on commit drop;

insert into _gp_prueba values
  ('gijon1', 'santiagofloresoyola+gijon1@gmail.com', 'LuciaDados', date '1997-03-14', 'Gijón, Centro', 43.53, -5.66, array['es', 'en'], array['mesa', 'rol']::public.tipo_juego[], 'intermedio', 'presencial', array['entre_semana', 'viernes_tarde', 'sabados'], 15, 'ambos', array['risa_casual', 'novatos_bienvenidos']::public.ambiente_busqueda[], 'bardo', 'Me encanta enseñar juegos nuevos y quedar para partidas tranquilas de mesa y rol. Siempre llevo dados de sobra.'),
  ('gijon2', 'santiagofloresoyola+gijon2@gmail.com', 'MarcosDM', date '1992-07-02', 'Gijón, El Llano', 43.54, -5.65, array['es'], array['rol', 'mesa']::public.tipo_juego[], 'avanzado', 'ambas', array['viernes_tarde', 'sabados'], 25, 'master', array['rol_narrativo']::public.ambiente_busqueda[], 'maga_estratega', 'Máster de D&D y Cthulhu. Me gustan las historias largas, el roleo y que todo el mundo tenga su momento.'),
  ('gijon3', 'santiagofloresoyola+gijon3@gmail.com', 'SaraCartas', date '2002-11-23', 'Gijón, Cimadevilla', 43.54, -5.66, array['es', 'en'], array['tcg', 'mesa']::public.tipo_juego[], 'principiante', 'presencial', array['entre_semana', 'sabados'], 10, 'jugador', array['novatos_bienvenidos']::public.ambiente_busqueda[], 'picaro', 'Nueva en juegos de mesa y encantada con el Commander. Busco gente paciente para aprender y jugar en tiendas.'),
  ('gijon4', 'santiagofloresoyola+gijon4@gmail.com', 'DiegoTablero', date '1988-01-09', 'Gijón, La Calzada', 43.53, -5.67, array['es'], array['mesa']::public.tipo_juego[], 'intermedio', 'presencial', array['viernes_tarde', 'domingos'], 20, 'jugador', array['estrategia_dura']::public.ambiente_busqueda[], 'paladin', 'Eurogames de peso pesado y partidas largas. Si te gusta planificar recursos, soy tu compañero de mesa.'),
  ('gijon5', 'santiagofloresoyola+gijon5@gmail.com', 'IreneRolera', date '2005-05-30', 'Gijón, Somió', 43.53, -5.64, array['es', 'en'], array['rol']::public.tipo_juego[], 'principiante', 'online', array['entre_semana', 'viernes_tarde', 'domingos'], 30, 'jugador', array['rol_narrativo']::public.ambiente_busqueda[], 'bardo', 'Juego rol online con amigas y me apetece conocer más mesas. Me gusta crear personajes con mucha historia.'),
  ('gijon6', 'santiagofloresoyola+gijon6@gmail.com', 'PabloMesa', date '1985-09-12', 'Gijón, El Coto', 43.54, -5.67, array['es'], array['mesa', 'rol']::public.tipo_juego[], 'avanzado', 'ambas', array['sabados', 'domingos'], 35, 'ambos', array['risa_casual']::public.ambiente_busqueda[], 'paladin', 'Padre de familia con poco tiempo pero muchas ganas. Me apunto a partidas divertidas y a campañas de fin de semana.'),
  ('gijon7', 'santiagofloresoyola+gijon7@gmail.com', 'NereaCritica', date '1999-12-05', 'Gijón, Laviada', 43.53, -5.66, array['es', 'en'], array['tcg', 'rol']::public.tipo_juego[], 'intermedio', 'ambas', array['entre_semana', 'viernes_tarde'], 15, 'jugador', array['estrategia_dura']::public.ambiente_busqueda[], 'maga_estratega', 'Juego Magic desde el instituto y ahora descubro el rol. Me gustan las partidas competitivas pero con buen rollo.'),
  ('oviedo1', 'santiagofloresoyola+oviedo1@gmail.com', 'AlbaOviedo', date '1995-04-18', 'Oviedo, Centro', 43.36, -5.85, array['es', 'en'], array['mesa']::public.tipo_juego[], 'intermedio', 'presencial', array['sabados', 'domingos'], 25, 'jugador', array['novatos_bienvenidos']::public.ambiente_busqueda[], 'bardo', 'Quedo cada finde en Oviedo para jugar a mesa. Me encanta recibir gente nueva y explicar reglas sin prisa.'),
  ('madrid1', 'santiagofloresoyola+madrid1@gmail.com', 'JaviMazo', date '2000-06-21', 'Madrid, Malasaña', 40.43, -3.7, array['es', 'en'], array['tcg', 'mesa']::public.tipo_juego[], 'avanzado', 'ambas', array['entre_semana', 'viernes_tarde'], 20, 'jugador', array['estrategia_dura']::public.ambiente_busqueda[], 'picaro', 'Jugador de Commander y amante de los juegos de mesa modernos. Busco partidas en Madrid o por Tabletop Simulator.'),
  ('madrid2', 'santiagofloresoyola+madrid2@gmail.com', 'ClaraRol', date '1996-02-11', 'Madrid, Chamberí', 40.43, -3.7, array['es', 'en'], array['rol']::public.tipo_juego[], 'intermedio', 'online', array['domingos', 'entre_semana'], 50, 'master', array['rol_narrativo']::public.ambiente_busqueda[], 'maga_estratega', 'Máster online de Cthulhu y D&D. Me gusta el terror suave, los misterios y las mesas con gente implicada.'),
  ('barcelona1', 'santiagofloresoyola+barcelona1@gmail.com', 'RaulMeeple', date '1991-08-27', 'Barcelona, Gràcia', 41.4, 2.17, array['es', 'en'], array['mesa']::public.tipo_juego[], 'intermedio', 'presencial', array['viernes_tarde', 'sabados'], 20, 'jugador', array['risa_casual']::public.ambiente_busqueda[], 'paladin', 'Coleccionista de juegos de mesa y organizador de partidas en Gràcia. Siempre abierto a probar cosas nuevas.'),
  ('barcelona2', 'santiagofloresoyola+barcelona2@gmail.com', 'MartaD20', date '1998-10-03', 'Barcelona, Sants', 41.38, 2.13, array['es', 'en'], array['rol', 'mesa']::public.tipo_juego[], 'principiante', 'ambas', array['sabados', 'domingos'], 15, 'jugador', array['novatos_bienvenidos']::public.ambiente_busqueda[], 'bardo', 'Acabo de empezar en D&D y estoy encantada. Busco mesa para jugar los fines de semana, mejor cerca de Sants.'),
  ('valencia1', 'santiagofloresoyola+valencia1@gmail.com', 'HugoOnline', date '1993-03-07', 'Valencia, Ruzafa', 39.47, -0.38, array['es', 'en'], array['rol', 'tcg']::public.tipo_juego[], 'avanzado', 'online', array['entre_semana', 'domingos'], 50, 'ambos', array['estrategia_dura']::public.ambiente_busqueda[], 'picaro', 'Vivo en Valencia pero juego mucho online. Me gustan las campañas largas de rol y el Magic competitivo.'),
  ('sevilla1', 'santiagofloresoyola+sevilla1@gmail.com', 'LuciaSur', date '2001-01-25', 'Sevilla, Triana', 37.39, -5.99, array['es'], array['mesa', 'rol']::public.tipo_juego[], 'principiante', 'presencial', array['viernes_tarde', 'sabados'], 25, 'jugador', array['risa_casual']::public.ambiente_busqueda[], 'paladin', 'Buscando mesa en Sevilla para reírme un rato con Catan o una partida de rol ligerita.'),
  ('bilbao1', 'santiagofloresoyola+bilbao1@gmail.com', 'IkerMazo', date '1989-07-16', 'Bilbao, Indautxu', 43.26, -2.94, array['es', 'en'], array['tcg']::public.tipo_juego[], 'intermedio', 'ambas', array['sabados'], 20, 'jugador', array['estrategia_dura']::public.ambiente_busqueda[], 'picaro', 'Jugador de Pokémon TCG y Magic. Me apetece quedar en Bilbao para torneos caseros o partidas online.'),
  ('zaragoza1', 'santiagofloresoyola+zaragoza1@gmail.com', 'ElenaMesa', date '1994-05-08', 'Zaragoza, Centro', 41.65, -0.88, array['es', 'en'], array['mesa', 'rol']::public.tipo_juego[], 'intermedio', 'ambas', array['entre_semana', 'sabados'], 30, 'ambos', array['novatos_bienvenidos']::public.ambiente_busqueda[], 'bardo', 'Me encanta el rol y los juegos de mesa familiares. Organizo partidas abiertas para todo el mundo.');

create temp table _gp_ids on commit drop as
select
  p.*,
  (md5('gp-usuario:' || p.correo))::uuid as usuario_id,
  (md5('gp-identidad:' || p.correo))::uuid as identidad_id
from _gp_prueba p;

insert into auth.users (
  instance_id, id, aud, role, email, encrypted_password,
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
  created_at, updated_at, is_sso_user, is_anonymous
)
select
  '00000000-0000-0000-0000-000000000000'::uuid,
  i.usuario_id,
  'authenticated',
  'authenticated',
  i.correo,
  extensions.crypt('PruebaJuegos2026!', extensions.gen_salt('bf', 10)),
  timestamptz '2026-12-23 20:00:00+00',
  '{"provider":"email","providers":["email"]}'::jsonb,
  jsonb_build_object('email_verified', true),
  timestamptz '2026-12-23 20:00:00+00', timestamptz '2026-12-23 20:00:00+00', false, false
from _gp_ids i
on conflict (id) do nothing;

insert into auth.identities (
  id, user_id, provider_id, identity_data, provider,
  last_sign_in_at, created_at, updated_at
)
select
  i.identidad_id,
  i.usuario_id,
  i.usuario_id::text,
  jsonb_build_object('sub', i.usuario_id::text, 'email', i.correo, 'email_verified', true, 'phone_verified', false),
  'email',
  null, timestamptz '2026-12-23 20:00:00+00', timestamptz '2026-12-23 20:00:00+00'
from _gp_ids i
on conflict (id) do nothing;

-- GoTrue espera cadenas vacias (no NULL) en estos tokens para poder iniciar sesion.
update auth.users u
set confirmation_token = '',
    recovery_token = '',
    email_change_token_new = '',
    email_change = '',
    email_change_token_current = '',
    phone_change = '',
    phone_change_token = '',
    reauthentication_token = ''
from _gp_ids i
where u.id = i.usuario_id;

insert into public.perfiles (
  id, apodo, avatar_url, biografia, idiomas, tipos_juego, nivel, modalidad,
  disponibilidad, zona_aproximada, perfil_completo, rol_habitual,
  ambiente_buscado, clase_dnd, radio_busqueda_km
)
select
  i.usuario_id, i.apodo, null, i.biografia, i.idiomas, i.tipos, i.nivel, i.modalidad,
  i.disponibilidad, i.zona, true, i.rol, i.ambientes, i.clase, i.radio
from _gp_ids i
on conflict (id) do update set
  apodo = excluded.apodo,
  biografia = excluded.biografia,
  idiomas = excluded.idiomas,
  tipos_juego = excluded.tipos_juego,
  nivel = excluded.nivel,
  modalidad = excluded.modalidad,
  disponibilidad = excluded.disponibilidad,
  zona_aproximada = excluded.zona_aproximada,
  perfil_completo = true,
  rol_habitual = excluded.rol_habitual,
  ambiente_buscado = excluded.ambiente_buscado,
  clase_dnd = excluded.clase_dnd,
  radio_busqueda_km = excluded.radio_busqueda_km;

insert into public.datos_privados_usuario (usuario_id, fecha_nacimiento)
select i.usuario_id, i.nacimiento from _gp_ids i
on conflict (usuario_id) do update set fecha_nacimiento = excluded.fecha_nacimiento;

insert into public.consentimientos_rgpd (usuario_id, version_politica, aceptado_en)
select i.usuario_id, '1.0', timestamptz '2026-12-23 20:00:00+00' from _gp_ids i
on conflict (usuario_id, version_politica) do nothing;

insert into public.ubicaciones_aproximadas (usuario_id, lat_redondeada, lon_redondeada)
select i.usuario_id, i.lat, i.lon from _gp_ids i
on conflict (usuario_id) do update set
  lat_redondeada = excluded.lat_redondeada,
  lon_redondeada = excluded.lon_redondeada;

create temp table _gp_juegos (
  clave text not null, nombre text not null, tipo public.tipo_juego not null, lista public.lista_juego not null
) on commit drop;

insert into _gp_juegos values
  ('gijon1', 'Catan', 'mesa', 'tengo'),
  ('gijon1', 'D&D 5e', 'rol', 'tengo'),
  ('gijon1', 'Root', 'mesa', 'quiero_probar'),
  ('gijon1', 'Dune Imperium', 'mesa', 'quiero_probar'),
  ('gijon2', 'D&D 5e', 'rol', 'tengo'),
  ('gijon2', 'La Llamada de Cthulhu', 'rol', 'tengo'),
  ('gijon2', 'Pathfinder 2e', 'rol', 'quiero_probar'),
  ('gijon3', 'Magic: Commander', 'tcg', 'tengo'),
  ('gijon3', 'Pokémon TCG', 'tcg', 'tengo'),
  ('gijon3', 'Catan', 'mesa', 'quiero_probar'),
  ('gijon4', 'Terraforming Mars', 'mesa', 'tengo'),
  ('gijon4', 'Catan', 'mesa', 'tengo'),
  ('gijon4', 'Root', 'mesa', 'quiero_probar'),
  ('gijon5', 'D&D 5e', 'rol', 'tengo'),
  ('gijon5', 'Pathfinder 2e', 'rol', 'quiero_probar'),
  ('gijon6', 'D&D 5e', 'rol', 'tengo'),
  ('gijon6', 'Terraforming Mars', 'mesa', 'tengo'),
  ('gijon6', 'Dune Imperium', 'mesa', 'quiero_probar'),
  ('gijon7', 'Magic: Commander', 'tcg', 'tengo'),
  ('gijon7', 'D&D 5e', 'rol', 'tengo'),
  ('gijon7', 'Pathfinder 2e', 'rol', 'quiero_probar'),
  ('oviedo1', 'Catan', 'mesa', 'tengo'),
  ('oviedo1', 'Dune Imperium', 'mesa', 'tengo'),
  ('oviedo1', 'Terraforming Mars', 'mesa', 'quiero_probar'),
  ('madrid1', 'Magic: Commander', 'tcg', 'tengo'),
  ('madrid1', 'Pokémon TCG', 'tcg', 'tengo'),
  ('madrid1', 'Root', 'mesa', 'quiero_probar'),
  ('madrid2', 'La Llamada de Cthulhu', 'rol', 'tengo'),
  ('madrid2', 'D&D 5e', 'rol', 'tengo'),
  ('madrid2', 'Pathfinder 2e', 'rol', 'quiero_probar'),
  ('barcelona1', 'Terraforming Mars', 'mesa', 'tengo'),
  ('barcelona1', 'Root', 'mesa', 'tengo'),
  ('barcelona1', 'Dune Imperium', 'mesa', 'quiero_probar'),
  ('barcelona2', 'D&D 5e', 'rol', 'tengo'),
  ('barcelona2', 'Dune Imperium', 'mesa', 'quiero_probar'),
  ('valencia1', 'Magic: Commander', 'tcg', 'tengo'),
  ('valencia1', 'La Llamada de Cthulhu', 'rol', 'tengo'),
  ('valencia1', 'D&D 5e', 'rol', 'quiero_probar'),
  ('sevilla1', 'Catan', 'mesa', 'tengo'),
  ('sevilla1', 'D&D 5e', 'rol', 'tengo'),
  ('sevilla1', 'Magic: Commander', 'tcg', 'quiero_probar'),
  ('bilbao1', 'Pokémon TCG', 'tcg', 'tengo'),
  ('bilbao1', 'Magic: Commander', 'tcg', 'quiero_probar'),
  ('zaragoza1', 'Catan', 'mesa', 'tengo'),
  ('zaragoza1', 'D&D 5e', 'rol', 'tengo'),
  ('zaragoza1', 'Root', 'mesa', 'quiero_probar');

insert into public.juegos_favoritos (usuario_id, nombre_juego, tipo, lista)
select i.usuario_id, j.nombre, j.tipo, j.lista
from _gp_juegos j
join _gp_ids i on i.clave = j.clave
on conflict (usuario_id, nombre_juego, tipo, lista) do nothing;

select i.correo, i.apodo, i.zona, i.clase,
       (select count(*) from public.juegos_favoritos j where j.usuario_id = i.usuario_id) as juegos
from _gp_ids i order by i.correo;

commit;
