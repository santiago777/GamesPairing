# AGENTS.md

## Proyecto
App móvil (iOS y Android) para encontrar gente con la que jugar a juegos de mesa, rol y TCG, en persona u online. Funciona con un sistema de descubrimiento y coincidencias parecido al de Tinder. No es una app de citas.

### Primera versión (MVP)
1. Registro y perfil: apodo, foto, idiomas, tipo de juego (mesa, rol, TCG), juegos favoritos, nivel, modalidad (presencial, online o ambas), disponibilidad y zona.
2. Descubrir: tarjetas para deslizar, con filtros por juego, modalidad, distancia y disponibilidad.
3. Coincidencias y chat: solo pueden escribirse quienes se han aceptado mutuamente.

Fuera del MVP (no implementar sin pedirlo): grupos y mesas, eventos, tiendas, valoraciones, pagos.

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
src/compartido/       componentes, hooks, utilidades
src/i18n/             es.json, en.json
supabase/migrations/  Cambios de base de datos
supabase/functions/   Edge Functions
```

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

Una tarea está terminada cuando las comprobaciones pasan, funciona en iOS y Android (o indicas qué no pudiste probar) y los textos están en los dos idiomas.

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
