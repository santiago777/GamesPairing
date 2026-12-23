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
- **Punto de continuacion:** rama `feature/autenticacion-rgpd`; remoto `origin` en `https://github.com/santiago777/GamesPairing.git`, con `main`, `develop` y `feature/autenticacion-rgpd` subidas. Disenos de Stitch actualizados a 14 pantallas en `docs/disenos/` (incluye login, registro, recuperar contrasena y onboarding de 4 pasos).
- **Decisiones tomadas (23 de diciembre de 2026):** nombre visible provisional **DadoMatch** en variable global facil de cambiar (revisar antes de publicar); instalar las fuentes del diseno; tema oscuro para despues; recuperar contrasena para despues; onboarding de 4 pasos aprobado; avatar con IA pospuesto (solo subida de foto en el MVP).
- **Rama activa:** `feature/autenticacion-rgpd` (creada desde `develop`).
- **Fases 0 y 1:** completadas y fusionadas en `develop`.
- **Fase 2:** completada y fusionada en `develop`; verificada contra el proyecto Supabase remoto (`ccavphxawfllgycawxlh`, región UE `eu-west-1` Irlanda, PostgreSQL 17): 3 migraciones aplicadas y 15/15 aserciones pgTAP correctas.
- **Fase 3:** código completo en `feature/autenticacion-rgpd` (validación +18, consentimiento RGPD, rutas protegidas y auth por correo/Google/Apple). `lint`, tipos y 28 pruebas correctas; bundles iOS y Android exportados sin errores. Configuración de Auth comprobada: correo activado con confirmación obligatoria; Google y Apple aún desactivados en Supabase.
- **Disenos:** exportacion de Google Stitch (14 pantallas, sistema "DadoMatch") organizada en [docs/disenos/README.md](disenos/README.md) y tokens en [docs/disenos/sistema-diseno.md](disenos/sistema-diseno.md). Incluye login, registro, recuperar contrasena, onboarding de 4 pasos, perfil/edicion, descubrir, filtros, match critico y chat. Pendiente decidir marca, fuentes/iconos, tema oscuro, recuperacion de contrasena, alcance del onboarding y avatar IA; ver "Pendientes de diseno, marca y producto".
- **Pendiente inmediato:** configurar proveedores Google/Apple y URL de redirección `gamespairing://auth-callback`, probar el flujo en un dispositivo iOS/Android y fusionar `feature/autenticacion-rgpd` en `develop`.
- **Siguiente fase:** Fase 4 — Perfil de jugador y ajustes (`feature/perfil-ajustes`), pendiente de planificar/aprobar detalles y de decidir los puntos de diseno que afectan al perfil.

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
- [x] Corregir comprobacion de bloqueos mutuos en RLS mediante funcion `security definer` (`hay_bloqueo_entre`) y ampliar pruebas pgTAP a 15 aserciones.
- [x] Aplicar migraciones y ejecutar las pruebas pgTAP contra el proyecto Supabase remoto en región UE (`eu-west-1`, Irlanda) mediante `supabase db push` y `supabase db query`.
- [x] Conceder permisos DML de las tablas al rol `authenticated` (migracion `20261219000003_permisos_roles.sql`).
- [x] Crear `.env` local con `EXPO_PUBLIC_SUPABASE_URL` y la clave pública del proyecto.
- [ ] Desplegar la Edge Function `borrar-cuenta` cuando se use desde la app (Fase 4).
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
- [ ] Fusionar `feature/autenticacion-rgpd` en `develop` (previa aprobación).

---

## Fase 4 — Perfil de jugador y ajustes (`feature/perfil-ajustes`)
- [ ] Crear rama `feature/perfil-ajustes` desde `develop`.
- [ ] Definir tokens del sistema de diseno en `src/compartido/tema/` a partir de `docs/disenos/sistema-diseno.md` (colores claro/oscuro, tipografia, espaciado, radios, sombras y movimiento).
- [ ] Crear componentes base reutilizables (boton, campo de texto, chip, insignia, tarjeta, avatar y barra inferior) con borde de tinta `2px` y sombra solida.
- [ ] Alinear las pantallas existentes de autenticacion, consentimiento, politica de privacidad y ajustes con el sistema visual, usando como referencia `iniciar_sesi_n` y `crear_cuenta` (manteniendo fecha de nacimiento +18 y consentimiento RGPD explicito aunque el diseno no los muestre).
- [ ] Implementar recuperacion de contrasena segun `recuperar_contrase_a` (enlace magico con Supabase Auth, deep link y nueva contrasena) cuando se aborde despues del MVP.
- [ ] Implementar el onboarding de 4 pasos (`configura_tu_ficha`, `_paso_2`, `_paso_3`, `_paso_4`), adaptado al modelo de BD que se apruebe y definiendo el comportamiento de "Saltar".
- [ ] Construir creacion/edicion de perfil: apodo, foto (solo subida, sin IA en el MVP), idiomas, tipos de juego (mesa, rol, TCG), juegos favoritos, nivel, modalidad (presencial, online o ambas), disponibilidad y zona aproximada, usando como referencia `ficha_de_jugador`, `editar_ficha_y_juegos` y `foto_y_avatar_ia`.
- [ ] Implementar pantalla de ajustes: selector de idioma (`es` / `en`), política de privacidad y **borrado de cuenta desde la app** con confirmación.
- [ ] Habilitar lectura de perfil en caché cuando no hay conexión y aviso de estado offline.
- [ ] Añadir traducciones `es.json` / `en.json` y pruebas de formularios, validación y modo offline.
- [ ] Ejecutar lint, tipos, pruebas y verificar en iOS/Android.
- [ ] Fusionar `feature/perfil-ajustes` en `develop` (previa aprobación).

---

## Fase 5 — Descubrimiento y filtros (`feature/descubrir-tarjetas`)
- [ ] Crear rama `feature/descubrir-tarjetas` desde `develop`.
- [ ] Implementar tarjetas deslizables (gestos de aceptar/descartar y botones accesibles equivalentes).
- [ ] Implementar filtros por juego/tipo de juego, modalidad, distancia máxima y disponibilidad, usando como referencia `explorar`, `filtros_de_b_squeda` y `match_cr_tico`.
- [ ] Excluir perfiles ya evaluados y bloqueos mutuos; mostrar solo zona aproximada y distancia redondeada.
- [ ] Detectar y notificar visualmente nuevas coincidencias mutuas.
- [ ] Añadir traducciones `es.json` / `en.json` y pruebas de filtros, tarjetas y estados vacío/offline.
- [ ] Ejecutar lint, tipos, pruebas y verificar en iOS/Android.
- [ ] Fusionar `feature/descubrir-tarjetas` en `develop` (previa aprobación).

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

## Decisiones pendientes antes de Fase 4
- Confirmar el correo de contacto de privacidad (actualmente `privacidad@gamespairing.app` es un placeholder).
- Decidir si Apple Sign In entra en el MVP o se deja desactivado hasta contar con cuenta de Apple Developer.
- Decidir si se desactiva temporalmente la confirmación de correo en Supabase para acelerar las pruebas en dispositivo.
- Definir cómo se pide la zona aproximada (manual o con permiso de ubicación) en la Fase 4.
- Decidir los puntos de diseno que afectan al perfil: nombre/marca, fuentes/iconos, campos del diseno sin equivalente en BD y alcance del avatar IA (ver seccion siguiente).

---

## Pendientes de diseno, marca y producto (exportacion de Stitch)

Referencia: [docs/disenos/README.md](disenos/README.md) y [docs/disenos/sistema-diseno.md](disenos/sistema-diseno.md).

### Marca y nombre
- [x] Usar **DadoMatch** como nombre visible provisional del diseno (decision del 23 de diciembre de 2026), centralizado en una variable global `NOMBRE_APP` facil de cambiar y sin tocar identificadores tecnicos (`slug`, `scheme`, bundle/package) hasta que sea definitivo.
- [ ] **Revisar antes de publicar:** confirmar nombre definitivo (GamesPairing frente a DadoMatch) y, si cambia, actualizar textos, `app.json`, identificadores iOS/Android, URL de redireccion OAuth en Supabase, correo de contacto y docs.
- [ ] Decidir si el logo/dado D20 del diseno se convierte en icono y splash de la app (requiere generar/exportar assets).

### Tipografia e iconos (requieren aprobacion para anadir dependencias)
- [x] Aprobado instalar las fuentes de Google del diseno: `Permanent Marker` (titulares), `Truculenta` (texto) y `Spline Sans Mono` (nivel, distancia, horas), con `expo-font` y paquetes `@expo-google-fonts`.
- [ ] Decidir el set de iconos para `Material Symbols Outlined` del diseno (por ejemplo `@expo/vector-icons`, `expo-symbols` o iconos propios). Revisar tamano y carga en iOS/Android.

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
- [ ] Definir si el onboarding es obligatorio para marcar `perfil_completo` y que ocurre con "Saltar" (dejar perfil incompleto, volver a pedirlo al entrar o permitir usar la app con perfil minimo).
- [ ] Campos nuevos del onboarding sin columna en BD: **rol habitual** (Jugador/a, Master/DM, Ambos), **ambiente que busca** (risa y casual, rol narrativo, estrategia dura, novatos bienvenidos), **"quiero probar"** separado de "tengo" y **clase D&D**. Decidir si entran en el esquema (migracion + RLS + tipos) o si se recortan del diseno.
- [ ] Definir como se guarda la **zona escrita** (ciudad/barrio) del paso 2 y el **radio de busqueda** (2-50 km): geocodificacion o seleccion manual para obtener coordenadas redondeadas, campo/columna o preferencia local. Nunca guardar ubicacion exacta.
- [ ] Definir los valores cerrados de **disponibilidad** del onboarding y su mapeo a `disponibilidad text[]` y a los filtros de la Fase 5.
- [ ] Decidir si la **clase D&D** y el **avatar IA** del paso 4 entran en el MVP; si no, el paso 4 se limita a apodo y subida de foto.

### Diferencias entre el diseno y la base de datos (requieren aprobacion si se cambia el esquema)
- [ ] **Clase / Titulo** ("Maga de Sofa", "Paladin de Eurogames") y **Rasgos** ("Cero toxicidad", "Acepto novatos"): no existen columnas para ellos en `perfiles`. Decidir si se anaden (migracion + RLS + tipos) o se eliminan del diseno.
- [ ] **Juegos que tengo** frente a **Quiero probar**: `juegos_favoritos` no distingue entre ambos. Decidir si se anade un campo/estado o se unifica en una sola lista.
- [ ] **Nivel numerico** ("Nvl. 18") frente al enum `nivel_jugador` (`principiante`, `intermedio`, `avanzado`). Decidir si se muestra el texto del enum o se cambia el modelo.
- [ ] **Dias habituales** ("Entre semana", "Vie tarde", "Sabados"...) frente a `disponibilidad text[]`: definir valores cerrados, traduccion y validacion.
- [ ] Zona aproximada y distancia: formato compacto en monoespaciada (`A 2,4 km` en es / `2.4 km` en en); confirmar redondeo y que nunca se muestre ubicacion exacta.
- [ ] Voz y terminologia del diseno ("Ficha", "Partidas", "Match", "Echar una partida"): decidir si se usa en es/en y anadir claves de traduccion coherentes.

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
