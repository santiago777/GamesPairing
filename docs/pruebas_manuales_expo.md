# Pruebas manuales en dispositivo con Expo Go (Fase 4)

Checklist para validar en iOS y Android los flujos de la Fase 4 mientras se prepara la Fase 5.

## Arranque local

```bash
cd /Users/certideal/Desktop/GamesPairing
git checkout develop
git pull
npm install
npx expo start
```

- Instala la ultima version de **Expo Go** (App Store / Google Play); el proyecto usa **Expo SDK 58**.
- Escanea el QR con la camara (iOS) o desde Expo Go (Android).
- Movil y Mac en la misma Wi-Fi. Si no conecta, usa `npx expo start --tunnel`.
- El archivo `.env` local debe existir con `EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY`. Nunca se sube al repositorio.
- Si hay cambios de codigo o fuentes raras: `npx expo start -c`.

## Comandos utiles de Supabase (proyecto remoto)

El proyecto Supabase remoto es `ccavphxawfllgycawxlh` (UE, Irlanda). El CLI se ejecuta con `npx --yes supabase@latest ...` y no necesita Docker si se usa `--remote`.

```bash
# Consultar o ejecutar un SQL (tambien el seed de cuentas de prueba)
npx --yes supabase@latest db query --remote --yes -f supabase/seed/usuarios_prueba.sql

# Aplicar migraciones nuevas (pedir aprobacion antes; desbloquea Keychain)
npx --yes supabase@latest db push --remote --yes

# Ejecutar pruebas RLS/pgTAP
npx --yes supabase@latest db query --remote --yes -f supabase/tests/rls_pruebas.sql

# Desplegar la Edge Function de borrado (pedir aprobacion antes)
npx --yes supabase@latest functions deploy borrar-cuenta --project-ref ccavphxawfllgycawxlh --yes
```

- `db query` devuelve el resultado del ultimo `select` del archivo; si hay varios, ejecutarlos en archivos separados.
- `supabase test db --remote` no sirve en esta maquina porque Docker no esta arrancado; usar `db query` con el archivo de pruebas.
- No subir `.env` ni pegar claves `service_role`; las consultas remotas ya se autentican con la sesion del CLI.

### Consultas utiles para revisar datos

```sql
-- Usuarios de Auth y si tienen el correo confirmado
select id, email, email_confirmed_at, last_sign_in_at
from auth.users
order by created_at desc;

-- Perfiles publicos
select id, apodo, perfil_completo, creado_en
from public.perfiles
order by creado_en desc;

-- Consentimiento RGPD
select usuario_id, version_politica, aceptado_en
from public.consentimientos_rgpd
order by aceptado_en desc;
```

En el panel de Supabase: **Table Editor** (esquema `public`) para tablas, **Authentication -> Users** para usuarios/confirmacion y **Logs** (Auth, API, Postgres) para errores. El registro solo crea la fila de `auth.users`; `perfiles`, `datos_privados_usuario` y `consentimientos_rgpd` aparecen despues de iniciar sesion, aceptar consentimiento y completar onboarding.

## Problemas frecuentes de Auth y Supabase

- **Registro con un correo ya existente:** `auth.signUp` puede devolver un objeto con `id` nuevo, `identities: []` y `confirmation_sent_at`, pero **no crea usuario ni envia correo real**. Es la respuesta ofuscada de Supabase para no revelar que el correo existe. Comprobar el usuario real en `Authentication -> Users` o con SQL sobre `auth.users`.
- **Enlace de confirmacion que da error:** los enlaces de Supabase son de un solo uso. Si la cuenta ya tiene `email_confirmed_at`, el correo ya se consumio; no hace falta volver a pulsarlo. Si no se recuerda la contrasena (recuperacion fuera del MVP), borrar el usuario en Authentication -> Users y crearlo de nuevo con **Add user -> Create new user** + Auto Confirm, o registrarse otra vez con otro correo/alias.
- **No aparece nada en `perfiles` tras registrarse:** es normal hasta que el usuario inicia sesion, acepta consentimiento y completa el onboarding. El registro inicial solo escribe en `auth.users`.
- **Error 500 `Database error querying schema` al iniciar sesion (solo seeds):** revisar que los tokens de `auth.users` (`confirmation_token`, `recovery_token`, `email_change_token_new`, `email_change`, `email_change_token_current`, `phone_change`, `phone_change_token`, `reauthentication_token`) esten en `''` y no en `NULL`. El seed `usuarios_prueba.sql` ya lo corrige.
- **No se puede crear otro usuario con el mismo correo:** Supabase no permite duplicar correos en `auth.users`; usar alias de Gmail (`+gijon1`, etc.) o borrar el usuario anterior.
- **Google/Apple no funcionan todavia:** los proveedores estan desactivados en Supabase; usar correo y contrasena.

## Cuentas de prueba (seed)

El 23 de diciembre de 2026 se crearon **16 cuentas de prueba** en el proyecto Supabase remoto con `supabase/seed/usuarios_prueba.sql` (perfil completo, consentimiento RGPD, datos privados, ubicacion redondeada a 2 decimales y juegos en `tengo`/`quiero_probar`).

- **Contraseña comun:** `PruebaJuegos2026!`
- Correos con alias `+`: todos llegan al buzon de la cuenta principal, pero se pueden usar directamente para iniciar sesion sin confirmar nada (ya estan confirmados).
- Las cuentas entran directamente en inicio (no pasan por consentimiento ni onboarding) porque tienen `perfil_completo = true` y consentimiento version `1.0`.
- Para recrearlas o actualizarlas: `npx --yes supabase@latest db query --remote --yes -f supabase/seed/usuarios_prueba.sql`.
- **No usar estas cuentas en produccion real**; son solo para pruebas de desarrollo.

| Apodo | Correo | Zona | Juegos |
| --- | --- | --- | --- |
| LuciaDados | `santiagofloresoyola+gijon1@gmail.com` | Gijón, Centro | mesa + rol |
| MarcosDM | `santiagofloresoyola+gijon2@gmail.com` | Gijón, El Llano | rol + mesa |
| SaraCartas | `santiagofloresoyola+gijon3@gmail.com` | Gijón, Cimadevilla | TCG + mesa |
| DiegoTablero | `santiagofloresoyola+gijon4@gmail.com` | Gijón, La Calzada | mesa |
| IreneRolera | `santiagofloresoyola+gijon5@gmail.com` | Gijón, Somió | rol |
| PabloMesa | `santiagofloresoyola+gijon6@gmail.com` | Gijón, El Coto | mesa + rol |
| NereaCritica | `santiagofloresoyola+gijon7@gmail.com` | Gijón, Laviada | TCG + rol |
| AlbaOviedo | `santiagofloresoyola+oviedo1@gmail.com` | Oviedo, Centro | mesa |
| JaviMazo | `santiagofloresoyola+madrid1@gmail.com` | Madrid, Malasaña | TCG + mesa |
| ClaraRol | `santiagofloresoyola+madrid2@gmail.com` | Madrid, Chamberí | rol |
| RaulMeeple | `santiagofloresoyola+barcelona1@gmail.com` | Barcelona, Gràcia | mesa |
| MartaD20 | `santiagofloresoyola+barcelona2@gmail.com` | Barcelona, Sants | rol + mesa |
| HugoOnline | `santiagofloresoyola+valencia1@gmail.com` | Valencia, Ruzafa | rol + TCG |
| LuciaSur | `santiagofloresoyola+sevilla1@gmail.com` | Sevilla, Triana | mesa + rol |
| IkerMazo | `santiagofloresoyola+bilbao1@gmail.com` | Bilbao, Indautxu | TCG |
| ElenaMesa | `santiagofloresoyola+zaragoza1@gmail.com` | Zaragoza, Centro | mesa + rol |

## Notas de pruebas del usuario

- **23 de diciembre de 2026:** el usuario confirmo en Expo Go que el flujo de creacion de usuarios y la edicion de perfil funcionan correctamente. Pendiente anotar dispositivo/version y completar el resto de flujos del checklist; las incidencias nuevas se iran apuntando aqui y en la tabla de resultados.

## Registro de resultados

Rellena una fila por dispositivo:

| Flujo | iOS | Android | Notas |
| --- | --- | --- | --- |
| Arranque y login por correo | pendiente | pendiente | |
| Registro +18 + confirmacion correo | pendiente | pendiente | |
| Consentimiento RGPD + politica | pendiente | pendiente | |
| Onboarding 4 pasos (sin Saltar) | pendiente | pendiente | |
| Foto de perfil desde galeria | pendiente | pendiente | |
| Ubicacion aproximada (permiso) | pendiente | pendiente | |
| Ficha y edicion de juegos | pendiente | pendiente | |
| Ajustes: idioma es/en | pendiente | pendiente | |
| Cierre de sesion | pendiente | pendiente | |
| Borrado real de cuenta de pruebas | pendiente | pendiente | |
| Cache de ficha sin conexion | pendiente | pendiente | |

## Checklist detallada

### 1. Arranque y rutas protegidas
- [ ] Sin sesion solo se accede a login/registro/politica; las rutas privadas redirigen.
- [ ] Con sesion pero sin consentimiento se entra en consentimiento.
- [ ] Con consentimiento pero sin perfil completo se entra en onboarding y no se puede pasar a inicio.
- [ ] Con perfil completo se entra en inicio y funcionan los enlaces a ficha y ajustes.

### 2. Registro, confirmacion y consentimiento
- [ ] El registro rechaza fechas de nacimiento de menores de 18, correos invalidos y contrasenas distintas.
- [ ] Al crear cuenta aparece el aviso de correo enviado. Confirmar el correo desde el enlace recibido (revisar spam).
- [ ] Iniciar sesion con correo y contrasena despues de confirmar.
- [ ] En consentimiento, marcar la casilla es obligatorio; el enlace a politica de privacidad abre la pantalla.
- [ ] Aceptar y continuar lleva al onboarding.

### 3. Onboarding obligatorio de 4 pasos
- [ ] No aparece ningun boton "Saltar" en ningun paso.
- [ ] Paso 1: exige al menos una categoria; permite marcar/desmarcar juegos populares.
- [ ] Paso 2: exige modalidad, zona escrita y al menos un dia de disponibilidad; el slider de radio se mueve entre 2 y 50 km.
- [ ] Paso 2: "Usar mi ubicacion aproximada" pide permiso y solo guarda coordenadas redondeadas a 2 decimales (no se muestra ubicacion exacta).
- [ ] Paso 3: exige rol y al menos un ambiente; la biografia respeta el contador de 180 caracteres.
- [ ] Paso 4: subir foto abre la galeria y se ve la vista previa; el boton "Avatar IA" aparece deshabilitado con nota.
- [ ] Paso 4: apodo y clase D&D obligatorios; al terminar guarda y entra en inicio.
- [ ] Si se cierra la app a mitad del onboarding y se vuelve a abrir, el onboarding sigue siendo obligatorio (no se ha marcado `perfil_completo`).

### 4. Ficha y edicion
- [ ] Inicio -> "Ver mi ficha" muestra apodo, zona, modalidad, nivel, biografia, disponibilidad, radio y juegos separados en "Tengo" y "Quiero probar".
- [ ] "Editar mi ficha" carga los datos actuales y permite cambiar apodo, zona, biografia, modalidad, nivel, disponibilidad, radio, rol, ambiente, clase y foto.
- [ ] Añadir un juego nuevo valida nombre vacio y duplicados, y respeta la lista elegida ("Tengo" o "Quiero probar").
- [ ] Quitar un juego del chip lo elimina de la ficha al guardar.
- [ ] Al guardar se vuelve a la ficha y los cambios aparecen reflejados.

### 5. Ajustes
- [ ] Cambiar idioma a ingles cambia los textos y se mantiene tras recargar; volver a espanol y a automatico funciona.
- [ ] El enlace a politica de privacidad abre la pantalla desde ajustes.
- [ ] Cerrar sesion vuelve a login y limpia la cache de la ficha.
- [ ] "Borrar mi cuenta" pide confirmacion; cancelar no borra nada.
- [ ] Confirmar el borrado con una **cuenta de pruebas** cierra la sesion; esa cuenta ya no puede iniciar sesion y su avatar desaparece del bucket privado.

### 6. Sin conexion
- [ ] Con la ficha ya cargada, activar modo avion y reabrir la app: se ve el banner de sin conexion.
- [ ] Entrar en la ficha sin red y comprobar que se muestra la ultima ficha guardada en cache.
- [ ] Intentar guardar cambios sin red: muestra error de guardado y no se pierde el estado de forma silenciosa.

## Limitaciones conocidas en Expo Go
- **Google y Apple** no funcionan hasta activar los proveedores en Supabase; usar correo y contrasena.
- El retorno OAuth `gamespairing://auth-callback` requiere build de desarrollo, no Expo Go.
- En Expo Go los textos de los permisos nativos son los de Expo Go; los textos personalizados de `app.json` se aplican en la build final.
- La confirmacion de correo usa la configuracion de Supabase Auth; si llega el correo pero no se puede confirmar, revisar la plantilla/URL de redireccion en el panel de Supabase.

## Como registrar una incidencia
Anotar dispositivo, version de iOS/Android, pasos seguidos, resultado esperado y obtenido, y captura si ayuda. No incluir contrasenas, tokens ni claves de `.env`.
