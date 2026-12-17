# Plan de desarrollo e hitos del MVP — GamesPairing

Documento vivo de seguimiento para el desarrollo del MVP (iOS y Android) siguiendo las reglas de [AGENTS.md](../AGENTS.md).

Criterio de cierre por cada fase/tarea:
1. Rama `feature/...` creada desde `develop` con commits pequeños (Conventional Commits en español).
2. Sin errores de lint, comprobación de tipos (`strict: true`, sin `any`) ni pruebas.
3. Todos los textos visibles en `src/i18n/es.json` y `src/i18n/en.json`.
4. Verificado en iOS y Android (o documentado qué no se pudo probar).
5. Aprobación explícita antes de instalar/quitar dependencias, cambiar BD/RLS, borrar archivos, fusionar ramas o compilar en EAS.

---

## Pendiente para la próxima sesión
- **Estado actual**: rama `feature/base-proyecto` con Fase 1 terminada y verificada (`typecheck`, `lint`, `jest` y `expo doctor`).
- **Pendiente de verificación manual**: probar la app en móvil físico (iOS y Android) con Expo Go (`npm start`).
- **Decisiones pendientes antes de continuar**:
  1. ¿Autorizas fusionar `feature/base-proyecto` en `develop`?
  2. ¿Comenzamos la **Fase 2** (esquema de base de datos, Storage para avatares, políticas RLS con pruebas y Edge Function de borrado de cuenta en Supabase región UE)?
  3. ¿Tienes ya creado un proyecto en Supabase (región UE) o prefieres configurarlo/conectarlo al iniciar la Fase 2?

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
- [x] Ejecutar lint, tipos, pruebas base y `expo doctor` (pendiente verificación en iOS/Android con Expo Go al no tener Xcode/Android Studio instalados).
- [ ] Fusionar `feature/base-proyecto` en `develop` (previa aprobación).

---

## Fase 2 — Base de datos, Supabase (UE), RLS y RGPD (`feature/esquema-supabase-rls`)
- [ ] Obtener aprobación para crear/aplicar esquema de BD, RLS y proyecto Supabase en región UE.
- [ ] Crear rama `feature/esquema-supabase-rls` desde `develop`.
- [ ] Definir migraciones en `supabase/migrations/` (identificadores en español sin tildes ni `ñ`): `perfiles`, `juegos_favoritos`, `interacciones`, `coincidencias`, `mensajes`, `bloqueos`, `denuncias`, `consentimientos_rgpd`.
- [ ] Configurar almacenamiento de avatares en Supabase Storage con políticas de acceso.
- [ ] Implementar modelo de ubicación privada: guardar solo zona aproximada / referencia imprecisa y exponer únicamente nombre de zona y distancia redondeada.
- [ ] Activar Row Level Security (RLS) en todas las tablas.
- [ ] Escribir y ejecutar pruebas automatizadas de políticas RLS (aislamiento, bloqueos, chat solo con coincidencia mutua).
- [ ] Implementar Edge Function de borrado completo de cuenta (con `service_role` solo en servidor).
- [ ] Fusionar `feature/esquema-supabase-rls` en `develop` (previa aprobación).

---

## Fase 3 — Autenticación, verificación +18 y consentimiento RGPD (`feature/autenticacion-rgpd`)
- [ ] Crear rama `feature/autenticacion-rgpd` desde `develop`.
- [ ] Implementar inicio de sesión y registro con correo, Google y Apple (Supabase Auth).
- [ ] Añadir validación obligatoria de fecha de nacimiento (>= 18 años) en el registro (React Hook Form + Zod).
- [ ] Añadir pantalla de consentimiento RGPD explícito y enlace a política de privacidad, registrando aceptación.
- [ ] Proteger rutas con Expo Router según estado de sesión y registro completo.
- [ ] Añadir traducciones `es.json` / `en.json` y pruebas unitarias/componentes.
- [ ] Ejecutar lint, tipos, pruebas y verificar en iOS/Android.
- [ ] Fusionar `feature/autenticacion-rgpd` en `develop` (previa aprobación).

---

## Fase 4 — Perfil de jugador y ajustes (`feature/perfil-ajustes`)
- [ ] Crear rama `feature/perfil-ajustes` desde `develop`.
- [ ] Construir creación/edición de perfil: apodo, foto, idiomas, tipos de juego (mesa, rol, TCG), juegos favoritos, nivel, modalidad (presencial, online o ambas), disponibilidad y zona aproximada.
- [ ] Implementar pantalla de ajustes: selector de idioma (`es` / `en`), política de privacidad y **borrado de cuenta desde la app** con confirmación.
- [ ] Habilitar lectura de perfil en caché cuando no hay conexión y aviso de estado offline.
- [ ] Añadir traducciones `es.json` / `en.json` y pruebas de formularios, validación y modo offline.
- [ ] Ejecutar lint, tipos, pruebas y verificar en iOS/Android.
- [ ] Fusionar `feature/perfil-ajustes` en `develop` (previa aprobación).

---

## Fase 5 — Descubrimiento y filtros (`feature/descubrir-tarjetas`)
- [ ] Crear rama `feature/descubrir-tarjetas` desde `develop`.
- [ ] Implementar tarjetas deslizables (gestos de aceptar/descartar y botones accesibles equivalentes).
- [ ] Implementar filtros por juego/tipo de juego, modalidad, distancia máxima y disponibilidad.
- [ ] Excluir perfiles ya evaluados y bloqueos mutuos; mostrar solo zona aproximada y distancia redondeada.
- [ ] Detectar y notificar visualmente nuevas coincidencias mutuas.
- [ ] Añadir traducciones `es.json` / `en.json` y pruebas de filtros, tarjetas y estados vacío/offline.
- [ ] Ejecutar lint, tipos, pruebas y verificar en iOS/Android.
- [ ] Fusionar `feature/descubrir-tarjetas` en `develop` (previa aprobación).

---

## Fase 6 — Coincidencias, chat en tiempo real, bloqueo y denuncia (`feature/coincidencias-chat`)
- [ ] Crear rama `feature/coincidencias-chat` desde `develop`.
- [ ] Implementar listado de coincidencias mutuas activas.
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
- [ ] Revisar consistencia de `es.json` y `en.json` (cero textos hardcodeados).
- [ ] Probar flujo completo extremo a extremo en iOS y Android.
- [ ] Configurar `eas.json` y revisar variables de entorno (sin secretos en el repo ni `service_role` en la app).
- [ ] Fusionar `release/0.1.0` en `main` y `develop`, etiquetar versión `v0.1.0` y compilar en EAS (previa aprobación).

---

## Fuera del MVP (no implementar salvo petición expresa)
- Grupos y mesas
- Eventos
- Tiendas
- Valoraciones
- Pagos
