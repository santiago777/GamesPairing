# AGENTS.md

## Proyecto
App móvil (iOS y Android) para encontrar gente con la que jugar a juegos de mesa, rol y TCG, en persona u online. Funciona con un sistema de descubrimiento y coincidencias parecido al de Tinder. No es una app de citas.

### Primera versión (MVP)
1. Registro y perfil: apodo, foto, idiomas, tipo de juego (mesa, rol, TCG), juegos favoritos, nivel, modalidad (presencial, online o ambas), disponibilidad y zona.
2. Descubrir: tarjetas para deslizar, con filtros por juego, modalidad, distancia y disponibilidad.
3. Coincidencias y chat: solo pueden escribirse quienes se han aceptado mutuamente.

Fuera del MVP (no implementar sin pedirlo): grupos y mesas, eventos, tiendas, valoraciones, pagos.

## Contexto vivo (leer al retomar)
Antes de planificar o tocar codigo, revisa:
- `docs/plan_mvp.md`: estado actual, fases, decisiones y pendientes (fuente de verdad del avance).
- `docs/pruebas_manuales_expo.md`: arranque con Expo Go, cuentas de prueba, checklist de pruebas manuales y problemas frecuentes de Auth.
- `docs/disenos/README.md` y `docs/disenos/sistema-diseno.md`: referencia visual y mapa diseno <-> app.

Estado resumido a 23 de diciembre de 2026:
- Fases 0-4 completadas y fusionadas en `develop`; siguiente fase: Fase 5 (Descubrimiento y filtros, `feature/descubrir-tarjetas`).
- Auth por correo operativa; Google y Apple siguen desactivados en Supabase; recuperacion de contrasena, tema oscuro y avatar con IA quedan fuera del MVP.
- 16 cuentas de prueba creadas en el Supabase remoto mediante `supabase/seed/usuarios_prueba.sql`; cuentas y contrasena comun en `docs/pruebas_manuales_expo.md`.
- Pendiente: registrar resultados de pruebas manuales en dispositivo, probar el borrado real con una cuenta de prueba, configurar Google/Apple y la URL `gamespairing://auth-callback`.
- Mantener actualizados `docs/plan_mvp.md` (Estado actual y checkboxes de la fase) y este archivo cuando cambie una regla o aprendizaje duradero.

## Stack
- React Native con Expo (última versión estable del SDK) y TypeScript en modo estricto.
- Navegación: Expo Router.
- Datos remotos: TanStack Query. Estado local: Zustand.
- Backend: Supabase (Auth, Postgres, Storage, Realtime, Edge Functions), región de la UE.
- Formularios y validación: React Hook Form y Zod.
- Traducciones: i18next y expo-localization.
- Pruebas: Jest y React Native Testing Library.
- Compilación y publicación: EAS.

Consulta la documentación oficial de la versión instalada antes de usar una API.

## Estructura
```
app/                  Rutas (Expo Router)
src/funciones/        perfil/ descubrir/ coincidencias/ chat/ autenticacion/
src/compartido/       componentes, tema, constantes, tipos, servicios, hooks y utilidades
src/i18n/             es.json, en.json
docs/                 plan_mvp.md, pruebas_manuales_expo.md, disenos/
supabase/migrations/  Cambios de base de datos
supabase/functions/   Edge Functions
supabase/seed/        Datos de prueba (no usar en produccion real)
supabase/tests/       Pruebas RLS/pgTAP
```

## Entorno y comandos frecuentes
- Proyecto en `/Users/certideal/Desktop/GamesPairing`; Node.js `v26.15.1` (nvm) y Expo SDK 58.
- App en local: `npx expo start` (usar `-c` si hay cambios de fuentes/cache y `--tunnel` si el movil no conecta). Probar con Expo Go escaneando el QR.
- `.env` local: `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY` (nunca commitear; `service_role` solo en Supabase).
- Calidad: `npm run lint`, `npm run typecheck`, `npm test -- --watchAll=false`.
- Exportar bundles sin EAS: `npx expo export --platform ios` y `--platform android` (no sustituye la prueba en dispositivo).
- Supabase CLI via `npx --yes supabase@latest ...`:
  - Consultas/seed: `db query --remote --yes -f <archivo.sql>`.
  - Migraciones: `db push --remote --yes` (pide desbloqueo de Keychain; ejecutar solo con aprobacion).
  - Desplegar funcion: `functions deploy borrar-cuenta --project-ref ccavphxawfllgycawxlh --yes` (solo con aprobacion).
- Pruebas RLS: `npx --yes supabase@latest db query --remote --yes -f supabase/tests/rls_pruebas.sql`. Docker no esta disponible; `supabase test db --remote` falla.

## Idioma y código
- Responde siempre en español.
- Variables, funciones, tablas, comentarios y commits en español, sin tildes ni ñ en los identificadores.
- Se mantienen en inglés las palabras reservadas, las APIs de librerías y las convenciones del framework (`use` en hooks, `app/`, `_layout`).
- Interfaz en español e inglés, seleccionable en ajustes. Por defecto, el idioma del móvil; si no es ninguno de los dos, inglés.
- Ningún texto visible escrito directamente en el código: siempre con claves en `es.json` y `en.json`.
- Componentes pequeños y sin `any`.

## Datos, privacidad y seguridad
- Solo mayores de 18 años. Comprobar la fecha de nacimiento en el registro.
- Inicio de sesión: correo, Google y Apple.
- Row Level Security activada en todas las tablas, con pruebas de sus políticas.
- Nunca guardar ni mostrar la ubicación exacta: solo zona aproximada y distancia redondeada.
- Obligatorio desde el MVP: bloquear, denunciar usuarios y contenido, y borrar la cuenta desde la app.
- Cumplir el RGPD: consentimiento claro, política de privacidad y los mínimos datos posibles.
- Sin conexión: mostrar perfil y chats guardados en caché y avisar del estado. No sincronizar escrituras complejas en el MVP.
- Secretos en `.env` (incluido en `.gitignore`). La clave `service_role` nunca va en la app.

## Supabase y datos de prueba
- Proyecto remoto unico de desarrollo/pruebas en la UE (`eu-west-1`, Irlanda), ref `ccavphxawfllgycawxlh`; migraciones aplicadas mediante `supabase db push --remote`.
- No cambiar esquema, RLS, funciones ni Edge Functions sin aprobacion. Los datos de prueba (seed) tambien cuentan como cambio de BD: solo con peticion o aprobacion explicita, y nunca en produccion real.
- Seed de 16 usuarios de prueba: `supabase/seed/usuarios_prueba.sql` (idempotente y reejecutable con `db query --remote`). Tienen perfil completo, consentimiento `1.0`, datos privados, coordenadas redondeadas a 2 decimales y juegos en `tengo`/`quiero_probar`; cuentas y contrasena comun en `docs/pruebas_manuales_expo.md`.
- Crear usuarios por SQL en `auth.users` (solo seeds): no insertar `confirmed_at` (columna generada) ni `email` en `auth.identities` (generada); insertar tambien la fila de `auth.identities`; usar `extensions.crypt(..., extensions.gen_salt('bf', 10))` en `encrypted_password`; y dejar los tokens (`confirmation_token`, `recovery_token`, `email_change*`, `phone_change*`, `reauthentication_token`) como cadena vacia `''`, no `NULL`, o GoTrue devuelve 500 `Database error querying schema` al iniciar sesion.
- `auth.signUp` con un correo ya registrado y confirmado devuelve un usuario ofuscado con `id` nuevo e `identities: []`; no crea otra fila ni envia correo real. No es un error.
- El enlace de confirmacion de correo de Supabase es de un solo uso; al reabrirlo da error aunque la cuenta ya este confirmada.
- Para pruebas de login: crear/editar usuario en Authentication -> Users con Auto Confirm, o usar las cuentas seed. Nunca compartir enlaces de confirmacion, tokens ni claves.
- La Edge Function `borrar-cuenta` ya esta desplegada; responde `401` sin JWT valido y el borrado real con cuenta de prueba sigue pendiente de verificar.

## Git flow
- `main`: solo versiones publicables. `develop`: integración.
- `feature/nombre` y `bugfix/nombre` salen de `develop` y vuelven a `develop`.
- `release/x.y.z` sale de `develop`; `hotfix/nombre` sale de `main`. Ambas se fusionan en `main` y `develop`.
- Etiquetar cada versión en `main`.
- Commits pequeños y frecuentes con Conventional Commits en español, por ejemplo `feat(perfil): anadir selector de juegos`.
- Un commit por cada paso que funcione. Cada bug corregido lleva su propio commit y, si es posible, una prueba.

## Forma de trabajar
1. Para tareas que no sean triviales, presenta un plan y espera aprobación.
2. Crea la rama correspondiente.
3. Implementa en pasos pequeños.
4. Ejecuta lint, comprobación de tipos y pruebas.
5. Haz commit y resume qué cambió y cómo probarlo en el móvil.
6. Actualiza la documentación viva: `docs/plan_mvp.md` (Estado actual y checkboxes de la fase), `docs/pruebas_manuales_expo.md` si hay pruebas manuales o incidencias, `docs/disenos/README.md` si cambia el mapa diseno <-> app, y este `AGENTS.md` si cambia una regla o aprendizaje duradero.

Una tarea está terminada cuando las comprobaciones pasan, funciona en iOS y Android (o indicas qué no pudiste probar) y los textos están en los dos idiomas.

## Pruebas y detalles tecnicos
- `renderHook` de React Native Testing Library v14 es asincrono (`await renderHook(...)`); en pruebas con `QueryClient` usar `gcTime: Infinity` para que Jest no quede abierto.
- `jest.setup.ts` incluye mocks globales de `expo-image-picker` y `expo-location`.
- La ficha de jugador se cachea con TanStack Query persistido en AsyncStorage; al cerrar sesion se limpia la cache (`queryClient.clear()`).
- Mantener paridad exacta de claves entre `src/i18n/es.json` y `src/i18n/en.json`; ningun texto visible directo en el codigo.

## Permisos
Puedes sin preguntar:
- Leer y editar archivos del proyecto.
- Ejecutar lint, tipos, pruebas y el servidor de desarrollo.
- Crear ramas `feature/` y `bugfix/` y hacer commits en ellas.

Pregunta antes de:
- Añadir o quitar dependencias.
- Cambiar la base de datos o las políticas de seguridad.
- Fusionar ramas, hacer push, compilar en EAS o publicar.
- Borrar archivos.

Nunca:
- Commits directos en `main` o `develop` (salvo las fusiones aprobadas y el commit inicial).
- `push --force`, reescribir historial compartido o borrar datos de producción.
- Subir secretos o desactivar Row Level Security.
- Dar por buenas unas pruebas que no has ejecutado.
