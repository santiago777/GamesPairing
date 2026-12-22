-- Permisos de tablas para el rol authenticated (RLS restringe las filas).
-- Las tablas se crearon mediante migracion y no heredaron los privilegios por defecto.

grant select, insert, update, delete on table public.perfiles to authenticated;
grant select, insert, update, delete on table public.datos_privados_usuario to authenticated;
grant select, insert, update, delete on table public.ubicaciones_aproximadas to authenticated;
grant select, insert, update, delete on table public.juegos_favoritos to authenticated;
grant select, insert, update, delete on table public.interacciones to authenticated;
grant select, insert, update, delete on table public.coincidencias to authenticated;
grant select, insert, update, delete on table public.mensajes to authenticated;
grant select, insert, update, delete on table public.bloqueos to authenticated;
grant select, insert, update, delete on table public.denuncias to authenticated;
grant select, insert, update, delete on table public.consentimientos_rgpd to authenticated;

grant usage on schema public to authenticated;
