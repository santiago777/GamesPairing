# Plan de desarrollo e hitos del MVP — GamesPairing

Documento vivo de seguimiento para el desarrollo del MVP (iOS y Android) siguiendo las reglas de [AGENTS.md](../AGENTS.md).

Criterio de cierre por cada fase/tarea:
1. Rama `feature/...` creada desde `develop` con commits pequeños (Conventional Commits en español).
2. Sin errores de lint, comprobación de tipos (`strict: true`, sin `any`) ni pruebas.
3. Todos los textos visibles en `src/i18n/es.json` y `src/i18n/en.json`.
4. Verificado en iOS y Android (o documentado qué no se pudo probar).
5. Aprobación explícita antes de instalar/quitar dependencias, cambiar BD/RLS, borrar archivos, fusionar ramas o compilar en EAS.

---

## Estado actual (23 de diciembre de 2026)
- **Punto de continuacion:** rama `develop`; remoto `origin` en `https://github.com/santiago777/GamesPairing.git`. Disenos de Stitch actualizados a 14 pantallas en `docs/disenos/` (incluye login, registro, recuperar contrasena y onboarding de 4 pasos).
- **Decisiones tomadas (23 de diciembre de 2026):** nombre visible provisional **DadoMatch** en variable global facil de cambiar (revisar antes de publicar); instalar las fuentes del diseno; tema oscuro para despues; recuperar contrasena para despues; onboarding de 4 pasos obligatorio y sin boton "Saltar"; avatar con IA pospuesto (solo subida de foto en el MVP); zona escrita y coordenadas redondeadas a 2 decimales solo si el usuario pulsa usar ubicacion.
- **Fases 0, 1, 2 y 3:** completadas y fusionadas en `develop`. Fase 2 verificada contra el proyecto Supabase remoto (`ccavphxawfllgycawxlh`, region UE `eu-west-1` Irlanda, PostgreSQL 17), con todas las migraciones aplicadas y 17/17 aserciones pgTAP correctas. Autenticacion por correo operativa; Google y Apple siguen desactivados en Supabase.
- **Fase 4:** fusionada en `develop` (`a3c2130`). Sistema visual, onboarding obligatorio de 4 pasos, ficha de jugador editable, ajustes con idioma/privacidad/borrado de cuenta y cache offline implementados. `lint`, tipos, 51 pruebas y bundles iOS/Android correctos. Edge Function `borrar-cuenta` desplegada en Supabase (23 de diciembre de 2026); responde `401` sin JWT valido. Prueba manual en dispositivo en curso con Expo Go; ver [docs/pruebas_manuales_expo.md](pruebas_manuales_expo.md).
- **Datos de prueba:** 16 cuentas creadas en el Supabase remoto mediante `supabase/seed/usuarios_prueba.sql` (7 en Gijon y 9 en Oviedo, Madrid, Barcelona, Valencia, Sevilla, Bilbao y Zaragoza), con perfil completo, consentimiento RGPD, datos privados, coordenadas redondeadas a 2 decimales y juegos en `tengo`/`quiero_probar`. Login comprobado por API. Cuentas y contrasena comun en [docs/pruebas_manuales_expo.md](pruebas_manuales_expo.md); no usar en produccion real.
- **Pruebas del usuario (23 de diciembre de 2026):** creacion de cuenta y edicion de perfil confirmadas como correctas en Expo Go (pendiente anotar dispositivo/version y completar el resto del checklist).
- **Documentacion viva:** este plan, [docs/pruebas_manuales_expo.md](pruebas_manuales_expo.md) (arranque, cuentas seed, comandos de Supabase y problemas frecuentes de Auth), [docs/disenos/README.md](disenos/README.md) (mapa diseno <-> app actualizado) y [AGENTS.md](../AGENTS.md) (reglas, entorno y aprendizajes duraderos).
- **Disenos:** exportacion de Google Stitch (14 pantallas, sistema "DadoMatch") organizada en [docs/disenos/README.md](disenos/README.md) y tokens en [docs/disenos/sistema-diseno.md](disenos/sistema-diseno.md). Incluye login, registro, recuperar contrasena, onboarding de 4 pasos, perfil/edicion, descubrir, filtros, match critico y chat; ver "Pendientes de diseno, marca y producto" para lo que queda fuera del MVP.
- **Pendiente inmediato:** completar y registrar la prueba manual en dispositivo (checklist en [docs/pruebas_manuales_expo.md](pruebas_manuales_expo.md)), incluido el borrado real con una cuenta de pruebas; configurar proveedores Google/Apple y URL de redireccion `gamespairing://auth-callback`; confirmar correo de contacto de privacidad y si se mantiene la confirmacion de correo durante las pruebas.
- **Siguiente fase:** Fase 5 — Descubrimiento y filtros (`feature/descubrir-tarjetas`); ver preparacion y checklist en la Fase 5.

---

## Stack tecnologico

| Capa | Tecnologias |
| --- | --- |
| App movil | React Native 0.88.2, React 19.3.0, Expo SDK 58 (`~58.1.4`), TypeScript 6 en modo `strict` |
| Navegacion | Expo Router `~58.1.1` |
| Datos remotos y caché | TanStack Query `^5.108.8` con persistencia en AsyncStorage (`@tanstack/query-async-storage-persister`), `@react-native-community/netinfo` para estado de conexion |
| Estado local | Zustand `^5.1.0` |
| Backend | Supabase (proyecto en UE, `eu-west-1` Irlanda): Auth, Postgres, Storage, Realtime y Edge Functions; cliente `@supabase/supabase-js ^2.120.1` |
| Formularios y validacion | React Hook Form `^7.93.0`, `@hookform/resolvers ^7.0.22` y Zod `^4.6.7` |
| Traducciones | i18next `^27.2.13`, react-i18next `^18.0.3` y expo-localization `~58.0.5` (`es.json` y `en.json`) |
| Seguridad | Row Level Security en todas las tablas, bucket privado `avatares`, Edge Function `borrar-cuenta` con `service_role` solo en servidor |
| Pruebas | Jest `~30.5.2`, jest-expo `~58.0.17` y React Native Testing Library `^14.1.1`; pgTAP para politicas RLS |
| Calidad de codigo | ESLint 9 con `eslint-config-expo` y Prettier `^3.10.3` |
| Compilacion y publicacion | EAS (pendiente de configurar `eas.json` en la Fase 7) |
| Entorno local | Node.js `v26.15.1` (nvm) y npm; Supabase CLI via `npx` para migraciones y pruebas remotas |

---

## Fase 0 — Inicialización del repositorio y Git Flow
- [x] Leer [AGENTS.md](../AGENTS.md) y definir reglas del proyecto.
- [x] Crear [.gitignore](../.gitignore) con `.env`, `.env*.local` y `.DS_Store`.
- [x] Inicializar repositorio Git en rama `main` con commit inicial (`6901fae`).
- [x] Crear rama `develop` desde `main`.

---

## Fase 1 — Base del proyecto, arquitectura, i18n y caché offline (`feature/base-proyecto`)
- [x] Obtener aprobación para instalar dependencias.
- [x] Crear rama `feature/base-proyecto` desde `develop`.
- [x] Guardar copia del plan de desarrollo en el repositorio (`docs/plan_mvp.md`).
- [x] Configurar identidad de Git global (`user.name` y `user.email`).
- [x] Instalar entorno local (`nvm` y Node.js LTS `v26.15.1` / `npm`; Homebrew no soporta Mac Intel y Metro usa watcher nativo de Node).
- [x] Inicializar Expo (SDK 58) con Expo Router y TypeScript (`strict: true`).
- [x] Crear estructura de carpetas: `app/`, `src/funciones/` (`perfil/`, `descubrir/`, `coincidencias/`, `chat/`, `autenticacion/`), `src/compartido/`, `src/i18n/`, `supabase/migrations/`, `supabase/functions/`.
- [x] Configurar ESLint, Prettier, Jest y React Native Testing Library.
- [x] Configurar `i18next` + `expo-localization` con `es.json` y `en.json` (idioma del dispositivo; inglés por defecto si no es `es` o `en`).
- [x] Configurar Zustand y TanStack Query con persistencia en caché para modo sin conexión + banner global de estado offline.
- [x] Crear `.env.example` y cliente base de Supabase (solo URL y clave pública).
- [x] Ejecutar lint, tipos, pruebas base y `expo doctor`, y verificar arranque del proyecto por el usuario.
- [x] Fusionar `feature/base-proyecto` en `develop`.

---

## Fase 2 — Base de datos, Supabase (UE), RLS y RGPD (`feature/esquema-supabase-rls`)
- [x] Obtener aprobación para crear el esquema de BD y RLS.
- [x] Crear rama `feature/esquema-supabase-rls` desde `develop`.
- [x] Definir migraciones en `supabase/migrations/` (identificadores en español sin tildes ni `ñ`): `perfiles`, `datos_privados_usuario`, `ubicaciones_aproximadas`, `juegos_favoritos`, `interacciones`, `coincidencias`, `mensajes`, `bloqueos`, `denuncias`, `consentimientos_rgpd`.
- [x] Configurar bucket privado `avatares` en Supabase Storage con políticas de acceso (upsert con `INSERT` + `SELECT` + `UPDATE`).
- [x] Implementar modelo de ubicación privada: guardar solo celda aproximada redondeada y exponer únicamente `zona_aproximada` y `distancia_km_redondeada` mediante `buscar_perfiles_descubrir`.
- [x] Activar Row Level Security (RLS) en todas las tablas con `TO authenticated` y `(select auth.uid())`.
- [x] Escribir suite de pruebas pgTAP de políticas RLS (`supabase/tests/rls_pruebas.sql`).
- [x] Implementar Edge Function de borrado completo de cuenta (`supabase/functions/borrar-cuenta/index.ts`, con `service_role` solo en servidor).
- [x] Crear tipos TypeScript estrictos en `src/compartido/tipos/base-datos.ts`.
- [x] Corregir comprobacion de bloqueos mutuos en RLS mediante funcion `security definer` (`hay_bloqueo_entre`) y ampliar pruebas pgTAP (17 aserciones en total tras la migracion de perfil).
- [x] Aplicar migraciones y ejecutar las pruebas pgTAP contra el proyecto Supabase remoto en región UE (`eu-west-1`, Irlanda) mediante `supabase db push` y `supabase db query`.
- [x] Conceder permisos DML de las tablas al rol `authenticated` (migracion `20261219000003_permisos_roles.sql`).
- [x] Crear `.env` local con `EXPO_PUBLIC_SUPABASE_URL` y la clave pública del proyecto.
- [x] Desplegar la Edge Function `borrar-cuenta` en Supabase (23 de diciembre de 2026); responde 401 ante peticiones sin JWT valido y sigue pendiente probar el borrado real con una cuenta de pruebas.
- [x] Fusionar `feature/esquema-supabase-rls` en `develop` (previa aprobación).

---

## Fase 3 — Autenticación, verificación +18 y consentimiento RGPD (`feature/autenticacion-rgpd`)
- [x] Crear rama `feature/autenticacion-rgpd` desde `develop`.
- [x] Implementar inicio de sesión y registro con correo, Google y Apple (Supabase Auth). Código listo; faltan credenciales de Google/Apple en el panel de Supabase.
- [x] Añadir validación obligatoria de fecha de nacimiento (>= 18 años) en el registro (React Hook Form + Zod).
- [x] Añadir pantalla de consentimiento RGPD explícito y enlace a política de privacidad, registrando aceptación en `consentimientos_rgpd`.
- [x] Proteger rutas con Expo Router (`Stack.Protected`) según estado de sesión y registro completo.
- [x] Añadir traducciones `es.json` / `en.json` y pruebas unitarias/componentes (28 pruebas).
- [x] Ejecutar lint, tipos, pruebas y exportar bundles de iOS/Android sin errores.
- [x] Comprobar configuración de Auth en Supabase (correo activo con confirmación; Google y Apple desactivados).
- [ ] Configurar proveedores Google/Apple y URLs de redirección (`gamespairing://auth-callback`) en Supabase.
- [ ] Probar el flujo completo en un dispositivo iOS/Android (registro con confirmación de correo, inicio de sesión, consentimiento, cierre de sesión y OAuth cuando esté configurado).
- [x] Fusionar `feature/autenticacion-rgpd` en `develop` (`3318f30`, previa aprobación).

---

## Fase 4 — Perfil de jugador y ajustes (`feature/perfil-ajustes`)
- [x] Crear rama `feature/perfil-ajustes` desde `develop`.
- [x] Definir tokens del sistema de diseno en `src/compartido/tema/` a partir de `docs/disenos/sistema-diseno.md` (colores claro/oscuro, tipografia, espaciado, radios, sombras y movimiento).
- [x] Crear componentes base reutilizables (boton, campo de texto, chip, grupo de chips, barra de progreso, encabezado de marca, tarjeta y avatar) con borde de tinta `2px` y sombra solida.
- [x] Alinear las pantallas existentes de autenticacion, consentimiento, politica de privacidad y ajustes con el sistema visual, usando como referencia `iniciar_sesi_n` y `crear_cuenta` (manteniendo fecha de nacimiento +18 y consentimiento RGPD explicito aunque el diseno no los muestre).
- [ ] Implementar recuperacion de contrasena segun `recuperar_contrase_a` (enlace magico con Supabase Auth, deep link y nueva contrasena) cuando se aborde despues del MVP.
- [x] Implementar el onboarding obligatorio de 4 pasos (`configura_tu_ficha`, `_paso_2`, `_paso_3`, `_paso_4`), sin boton "Saltar", adaptado al esquema aprobado (migracion `20261223000001_perfil_onboarding.sql` + tipos y pruebas RLS).
- [x] Construir creacion/edicion de perfil: apodo, foto (solo subida a bucket privado, sin IA en el MVP), tipos de juego (mesa, rol, TCG), juegos que tengo y quiero probar, nivel, modalidad (presencial, online o ambas), disponibilidad, rol habitual, ambiente, clase D&D, radio y zona aproximada, usando como referencia `ficha_de_jugador`, `editar_ficha_y_juegos` y `foto_y_avatar_ia`. Los idiomas quedan con los valores ya guardados en el perfil (seleccion completa de idiomas tras el MVP).
- [x] Implementar pantalla de ajustes: selector de idioma (`es` / `en` / automatico), politica de privacidad y **borrado de cuenta desde la app** con confirmacion (llama a la Edge Function `borrar-cuenta`).
- [x] Habilitar lectura de perfil en caché cuando no hay conexión y aviso de estado offline.
- [x] Añadir traducciones `es.json` / `en.json` y pruebas de validacion, servicio, componentes y modo offline.
- [x] Desplegar la Edge Function `borrar-cuenta` en Supabase (23 de diciembre de 2026).
- [ ] Probar el borrado real de una cuenta de pruebas desde la app (en curso con la prueba manual en Expo Go).
- [x] Crear 16 cuentas de prueba en el Supabase remoto (7 en Gijon y 9 en otras ciudades) con el seed `supabase/seed/usuarios_prueba.sql` y documentarlas en [docs/pruebas_manuales_expo.md](pruebas_manuales_expo.md).
- [x] Ejecutar lint, tipos, pruebas y exportar bundles iOS/Android sin errores (23 de diciembre de 2026: 11 suites, 51 pruebas).
- [ ] Verificar en dispositivo iOS/Android los flujos de la fase (en curso con Expo Go; checklist en [docs/pruebas_manuales_expo.md](pruebas_manuales_expo.md)).
- [x] Fusionar `feature/perfil-ajustes` en `develop` (`a3c2130`, previa aprobación).

---

## Fase 5 — Descubrimiento y filtros (`feature/descubrir-tarjetas`)

### Preparacion y decisiones tecnicas
- [ ] Revisar los disenos `explorar`, `filtros_de_b_squeda` y `match_cr_tico` y cerrar el alcance de tarjetas y filtros del MVP (juego/tipo, modalidad, distancia maxima y disponibilidad, como minimo).
- [ ] Revisar `public.buscar_perfiles_descubrir` (migracion inicial): ya excluye perfil propio, perfiles incompletos, ya evaluados y bloqueos mutuos, y devuelve distancia redondeada a multiplos de 5 km. Hoy filtra por modalidad, tipo de juego y distancia maxima, pero **no** por disponibilidad, juego concreto ni `radio_busqueda_km`. Si hay que ampliar filtros o campos de la tarjeta (rol habitual, ambiente, clase D&D, juegos), preparar migracion + RLS + pruebas pgTAP y **pedir aprobacion antes**.
- [ ] Decidir si los filtros se guardan en preferencias locales o solo viven durante la sesion, y como se comporta el filtro de distancia con perfiles solo online (sin coordenadas).
- [ ] Usar las cuentas seed para probar: iniciar sesion como un perfil de Gijon (por ejemplo `santiagofloresoyola+gijon1@gmail.com`) y comprobar que aparecen los otros 6 perfiles de Gijon; usar perfiles de otras ciudades para validar distancia y filtros.
- [ ] Verificar que nunca se exponen coordenadas exactas ni datos privados (solo `zona_aproximada` y distancia redondeada) y que no aparecen perfiles bloqueados ni ya evaluados.

### Checklist funcional
- [ ] Crear rama `feature/descubrir-tarjetas` desde `develop`.
- [ ] Implementar tarjetas deslizables (gestos de aceptar/descartar y botones accesibles equivalentes).
- [ ] Implementar filtros por juego/tipo de juego, modalidad, distancia maxima y disponibilidad, usando como referencia `explorar`, `filtros_de_b_squeda` y `match_cr_tico`.
- [ ] Excluir perfiles ya evaluados y bloqueos mutuos; mostrar solo zona aproximada y distancia redondeada.
- [ ] Detectar y notificar visualmente nuevas coincidencias mutuas.
- [ ] Añadir traducciones `es.json` / `en.json` y pruebas de filtros, tarjetas y estados vacio/offline.
- [ ] Ejecutar lint, tipos, pruebas y verificar en iOS/Android.
- [ ] Fusionar `feature/descubrir-tarjetas` en `develop` (previa aprobacion).

---

## Fase 6 — Coincidencias, chat en tiempo real, bloqueo y denuncia (`feature/coincidencias-chat`)
- [ ] Crear rama `feature/coincidencias-chat` desde `develop`.
- [ ] Implementar listado de coincidencias mutuas activas, usando como referencia `matches_y_chat`.
- [ ] Implementar chat 1 a 1 con Supabase Realtime (restringido a coincidencias mutuas sin bloqueo).
- [ ] Mostrar chats en caché local sin conexión + aviso de estado offline (sin sincronización compleja de escrituras).
- [ ] Implementar flujos obligatorios de **bloquear usuario** y **denunciar usuario/contenido** desde perfil y chat.
- [ ] Añadir traducciones `es.json` / `en.json` y pruebas de chat, bloqueo, denuncia y modo offline.
- [ ] Ejecutar lint, tipos, pruebas y verificar en iOS/Android.
- [ ] Fusionar `feature/coincidencias-chat` en `develop` (previa aprobación).

---

## Fase 7 — Endurecimiento y lanzamiento (`release/0.1.0`)
- [ ] Crear rama `release/0.1.0` desde `develop`.
- [ ] Ejecutar auditoría completa: lint, `tsc --noEmit`, todas las pruebas unitarias/componentes y pruebas RLS.
- [ ] Revisar consistencia de `es.json` y `en.json` (cero textos hardcodeados) y de la marca/nombre definitivo en textos legales y pantallas.
- [ ] Revisar coherencia visual con el sistema de diseno en todas las pantallas y ambos temas si se incluye el oscuro.
- [ ] Optimizar el peso del repositorio si los disenos siguen creciendo (convertir capturas/imagenes de `docs/disenos/` a WebP o conservar solo lo necesario).
- [ ] Probar flujo completo extremo a extremo en iOS y Android.
- [ ] Configurar `eas.json` y revisar variables de entorno (sin secretos en el repo ni `service_role` en la app).
- [ ] Fusionar `release/0.1.0` en `main` y `develop`, etiquetar versión `v0.1.0` y compilar en EAS (previa aprobación).

---

## Aprendizajes y decisiones tecnicas (23 de diciembre de 2026)
- **Signup con correo existente:** `auth.signUp` devuelve un usuario ofuscado con `id` nuevo e `identities: []` si el correo ya existe y esta confirmado; no crea fila ni envia correo real. No es un fallo.
- **Enlace de confirmacion:** el enlace de correo de Supabase es de un solo uso; al reabrirlo da error aunque la cuenta ya este confirmada.
- **Login de pruebas:** para pruebas en local se pueden crear usuarios desde Authentication -> Users con Auto Confirm, o usar las 16 cuentas seed. La recuperacion de contrasena sigue fuera del MVP.
- **Seed por SQL:** al insertar usuarios de prueba en `auth.users` no se puede escribir en columnas generadas (`confirmed_at`, y `email` en `auth.identities`), hay que insertar tambien `auth.identities`, usar `extensions.crypt(..., extensions.gen_salt('bf', 10))` y dejar los tokens de Auth en cadena vacia `''` (no `NULL`) para que GoTrue permita iniciar sesion.
- **Cuentas seed:** 16 cuentas con contrasena comun `PruebaJuegos2026!`, 7 en Gijon y 9 en otras ciudades; script `supabase/seed/usuarios_prueba.sql` y listado en [docs/pruebas_manuales_expo.md](pruebas_manuales_expo.md). No usar en produccion real.
- **Edge Function `borrar-cuenta`:** desplegada en Supabase; responde `401` sin JWT valido. Pendiente probar el borrado real con una cuenta de prueba desde la app.
- **Pruebas automatizadas:** `npm run lint`, `npm run typecheck` y `npm test -- --watchAll=false` en verde (11 suites, 51 pruebas); bundles iOS y Android exportados sin errores.
- **Entorno:** Supabase CLI remoto sin Docker; `db push`/`db query`/`functions deploy` piden confirmacion `--yes` y desbloqueo de Keychain. Detalles y comandos en [AGENTS.md](../AGENTS.md) y [docs/pruebas_manuales_expo.md](pruebas_manuales_expo.md).

## Decisiones pendientes
- Confirmar el correo de contacto de privacidad (actualmente `privacidad@gamespairing.app` es un placeholder).
- Decidir si Apple Sign In entra en el MVP o se deja desactivado hasta contar con cuenta de Apple Developer.
- Decidir si se desactiva temporalmente la confirmación de correo en Supabase para acelerar las pruebas en dispositivo.
- [x] Zona aproximada: texto escrito (`zona_aproximada`) y, opcionalmente, coordenadas redondeadas a 2 decimales si el usuario pulsa usar ubicación (nunca ubicación exacta).
- [x] Puntos de diseno del perfil: nombre/marca provisional DadoMatch, fuentes e iconos instalados, campos nuevos en BD aprobados y avatar IA pospuesto (ver seccion siguiente).

---

## Pendientes de diseno, marca y producto (exportacion de Stitch)

Referencia: [docs/disenos/README.md](disenos/README.md) y [docs/disenos/sistema-diseno.md](disenos/sistema-diseno.md).

### Marca y nombre
- [x] Usar **DadoMatch** como nombre visible provisional del diseno (decision del 23 de diciembre de 2026), centralizado en una variable global `NOMBRE_APP` facil de cambiar y sin tocar identificadores tecnicos (`slug`, `scheme`, bundle/package) hasta que sea definitivo.
- [ ] **Revisar antes de publicar:** confirmar nombre definitivo (GamesPairing frente a DadoMatch) y, si cambia, actualizar textos, `app.json`, identificadores iOS/Android, URL de redireccion OAuth en Supabase, correo de contacto y docs.
- [ ] Decidir si el logo/dado D20 del diseno se convierte en icono y splash de la app (requiere generar/exportar assets).

### Tipografia e iconos (requieren aprobacion para anadir dependencias)
- [x] Aprobado instalar las fuentes de Google del diseno: `Permanent Marker` (titulares), `Truculenta` (texto) y `Spline Sans Mono` (nivel, distancia, horas), con `expo-font` y paquetes `@expo-google-fonts`.
- [x] Se usa `@expo/vector-icons` (MaterialCommunityIcons) como equivalente a `Material Symbols Outlined` del diseno (instalado en Fase 4); revisar sustituciones visuales antes de publicar.

### Componentes y sistema visual
- [ ] Solicitar a Stitch la sticker sheet `components/` que menciona `dadomatch_design_system.md` (`avatar.html`, `button.html`, `card.html`, `chip.html`, `typography.html`); no viene en el ZIP exportado.
- [x] El **tema oscuro** (paleta definida en `sistema-diseno.md`) queda para despues del MVP; no hay capturas disenadas en oscuro.
- [ ] Implementar el tema oscuro en una fase posterior (revisar contraste y capturas antes).
- [ ] Definir el boton "Vista previa" de la barra superior del diseno (funcion real o eliminarlo en la implementacion).
- [ ] Disenar o adaptar las pantallas que aun no tienen referencia en Stitch: consentimiento RGPD, politica de privacidad y ajustes.

### Autenticacion y recuperacion de acceso (nuevos disenos)
- [ ] Decidir si **Apple Sign In** se mantiene aunque los disenos de login/registro solo muestran Google; actualizar disenos o implementacion.
- [ ] Mantener en el registro la **fecha de nacimiento (+18)**, la confirmacion de contrasena y el **consentimiento RGPD explicito**; el diseno de `crear_cuenta` no los incluye o los mezcla con "normas de buena rollo". Decidir si se reutiliza `consentimiento` por separado.
- [x] La pantalla de **recuperar contrasena** (`recuperar_contrase_a`) queda para despues del MVP; dejarlo apuntado: enviar enlace magico con `resetPasswordForEmail`, deep link de retorno, formulario de nueva contrasena, traducciones y pruebas.
- [ ] Decidir si el registro con Google pide apodo/fecha despues en el onboarding o en consentimiento (orden de pasos: registro -> confirmar correo -> consentimiento -> onboarding).

### Onboarding y perfil (nuevos disenos)
- [x] El onboarding de 4 pasos entra en el MVP (decision del 23 de diciembre de 2026).
- [x] El onboarding es obligatorio para marcar `perfil_completo` y no tiene boton "Saltar"; sin completarlo no se accede al resto de la app (decision del 23 de diciembre de 2026).
- [x] Campos nuevos del onboarding: **rol habitual**, **ambiente que busca**, **"quiero probar"** separado de "tengo" y **clase D&D** anadidos al esquema mediante migracion + RLS + tipos + pruebas pgTAP (17/17).
- [x] La **zona escrita** (ciudad/barrio) se guarda en `perfiles.zona_aproximada`; el **radio de busqueda** (2-50 km) en `perfiles.radio_busqueda_km`; si se pulsa usar ubicacion se guardan coordenadas redondeadas a 2 decimales en `ubicaciones_aproximadas`. Nunca se guarda ubicacion exacta.
- [x] Valores cerrados de **disponibilidad** definidos en constantes/validacion (`entre_semana`, `viernes_tarde`, `sabados`, `domingos`) y traducidos en `es.json`/`en.json`; se mapean a `disponibilidad text[]` para los filtros de la Fase 5.
- [x] La **clase D&D** entra en el paso 4 (sin bonificaciones de juego, solo perfil); el **avatar IA** queda pospuesto y en su lugar se muestra un boton deshabilitado con nota.

### Diferencias entre el diseno y la base de datos (requieren aprobacion si se cambia el esquema)
- [x] Para el MVP se usa la **clase D&D** (`perfiles.clase_dnd`); los titulos con bonificaciones y los rasgos del diseno no se implementan sin aprobar antes una nueva migracion.
- [x] **Juegos que tengo** frente a **Quiero probar** resuelto con la columna `lista_juego` en `juegos_favoritos` y unicidad por `(usuario_id, nombre_juego, tipo, lista)`.
- [x] Se mantiene el enum `nivel_jugador` (`principiante`, `intermedio`, `avanzado`) traducido en la ficha y editable en el perfil; no se usa nivel numerico.
- [x] **Dias habituales** con valores cerrados, traduccion y validacion en `disponibilidad` (ver arriba).
- [x] Zona y radio se muestran en monoespaciada; las coordenadas se redondean a 2 decimales y la interfaz nunca muestra ubicacion exacta. La distancia entre usuarios se implementara en la Fase 5 con los datos redondeados.
- [x] Voz y terminologia del diseno adaptadas con claves de traduccion coherentes en `es.json` y `en.json` (ficha, partida, match).

### Avatar con IA (`foto_y_avatar_ia`)
- [x] La generacion de avatar doodle con IA queda **pospuesta** (decision del 23 de diciembre de 2026); en el MVP solo se permite subir foto de perfil.
- [ ] Dejar preparada la zona/UI del avatar para enganchar la IA mas adelante sin rehacer el perfil (solo si no anade complejidad excesiva).
- [ ] Cuando se implemente en el futuro: elegir proveedor de IA y coste, definir consentimiento especifico y actualizar la politica de privacidad (se enviaria una foto del usuario a un tercero), almacenamiento en bucket privado `avatares`, limites de uso y borrado junto con la cuenta. Requiere aprobacion de dependencias, BD/RLS y Edge Function.

### Repositorio y assets
- [ ] La carpeta `docs/disenos/` ocupa unos 41 MB (ZIP de 21 MB + capturas/imagenes descomprimidas). Decidir si se elimina el ZIP duplicado o se convierten las imagenes a WebP para aligerar el repo.
- [ ] Revisar que futuras exportaciones de diseno no incluyan secretos, enlaces privados ni datos personales reales antes de commitear.

---

## Fuera del MVP (no implementar salvo petición expresa)
- Grupos y mesas
- Eventos
- Tiendas
- Valoraciones
- Pagos
