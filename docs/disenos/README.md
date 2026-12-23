# Disenos de GamesPairing

Referencias visuales y de sistema de diseno para construir las pantallas y componentes del MVP.

## Contenido

```
docs/disenos/
├── README.md                  # Este indice
├── sistema-diseno.md          # Tokens y reglas del sistema de diseno DadoMatch
└── stitch/
    └── exportaciones/
        ├── stitch_tabletop_match_mobile_app.zip                 # Export original de Stitch
        └── stitch_tabletop_match_mobile_app/
            ├── dadomatch_design_system.md                       # DESIGN.md original
            ├── iniciar_sesi_n/                                  # Acceso con Google o correo
            │   ├── screen.png
            │   └── code.html
            ├── crear_cuenta/                                    # Registro con Google o correo
            │   ├── screen.png
            │   └── code.html
            ├── recuperar_contrase_a/                            # Recuperar acceso por enlace magico
            │   ├── screen.png
            │   └── code.html
            ├── configura_tu_ficha/                              # Onboarding paso 1: categorias y juegos
            │   ├── screen.png
            │   ├── code.html
            │   └── images/
            ├── configura_tu_ficha_paso_2/                       # Paso 2: modalidad, zona y horarios
            │   ├── screen.png
            │   └── code.html
            ├── configura_tu_ficha_paso_3/                       # Paso 3: rol, ambiente y presentacion
            │   ├── screen.png
            │   └── code.html
            ├── configura_tu_ficha_paso_4/                       # Paso 4: avatar, apodo y clase
            │   ├── screen.png
            │   ├── code.html
            │   └── images/
            ├── explorar/
            │   ├── screen.png                                   # Captura 390x884
            │   ├── code.html                                    # Referencia HTML/Tailwind
            │   └── images/
            ├── filtros_de_b_squeda/
            │   ├── screen.png
            │   └── code.html
            ├── match_cr_tico/
            │   ├── screen.png
            │   ├── code.html
            │   └── images/
            ├── matches_y_chat/
            │   ├── screen.png
            │   ├── code.html
            │   └── images/
            ├── ficha_de_jugador/
            │   ├── screen.png
            │   ├── code.html
            │   └── images/
            ├── editar_ficha_y_juegos/
            │   ├── screen.png
            │   ├── code.html
            │   └── images/
            └── foto_y_avatar_ia/
                ├── screen.png
                ├── code.html
                └── images/
```

El ZIP original se conserva como copia intacta de la exportacion. El HTML de Stitch es **solo referencia**: es web (HTML + Tailwind) y no se copia a React Native; sirve para consultar medidas, colores, jerarquia y textos.

## Mapa de pantallas: diseno ↔ app

| Diseno Stitch | Ruta / pantalla de la app | Fase | Estado |
| --- | --- | --- | --- |
| `iniciar_sesi_n` | Iniciar sesion (`app/iniciar-sesion.tsx`) | Fase 3 / 4 | Existe con estilos provisionales; pendiente alinear y anadir acceso a recuperar contrasena |
| `crear_cuenta` | Registro (`app/registro.tsx`) y consentimiento (`app/consentimiento.tsx`) | Fase 3 / 4 | Existe con estilos provisionales; el diseno no muestra fecha de nacimiento ni consentimiento RGPD explicito (hay que mantenerlos) |
| `recuperar_contrase_a` | Recuperar contrasena (`app/recuperar-contrasena.tsx`, por crear) | Fase 4 | Pendiente; funcionalidad no implementada en Fase 3 |
| `configura_tu_ficha` | Onboarding paso 1: categorias y juegos favoritos | Fase 4 | Pendiente |
| `configura_tu_ficha_paso_2` | Onboarding paso 2: modalidad, zona, radio y disponibilidad | Fase 4 | Pendiente; revisar campos respecto a BD |
| `configura_tu_ficha_paso_3` | Onboarding paso 3: rol habitual, ambiente, presentacion y "quiero probar" | Fase 4 | Pendiente; revisar campos respecto a BD |
| `configura_tu_ficha_paso_4` | Onboarding paso 4: avatar, apodo y clase D&D | Fase 4 | Pendiente; avatar IA y clase no estan en el MVP/BD |
| `ficha_de_jugador` | Mi ficha / perfil (`app/perfil.tsx`, por crear) | Fase 4 | Pendiente |
| `editar_ficha_y_juegos` | Editar ficha (`app/perfil/editar.tsx` o similar, por crear) | Fase 4 | Pendiente |
| `foto_y_avatar_ia` | Foto y avatar (`app/perfil/avatar.tsx` o modal, por crear) | Fase 4 | Pendiente de decidir alcance del avatar IA |
| `explorar` | Descubrir / tarjetas (`app/descubrir.tsx` o pestana, por crear) | Fase 5 | Pendiente |
| `filtros_de_b_squeda` | Filtros de descubrimiento (modal o `app/descubrir/filtros.tsx`) | Fase 5 | Pendiente |
| `match_cr_tico` | Aviso de coincidencia mutua (modal dentro de descubrir/coincidencias) | Fase 5-6 | Pendiente |
| `matches_y_chat` | Coincidencias y chat (`app/coincidencias.tsx`, `app/chat/[id].tsx`) | Fase 6 | Pendiente |

## Como se usaran los disenos

1. **Tokens primero:** `sistema-diseno.md` pasa a `src/compartido/tema/` (`colores.ts`, `tipografia.ts`, `espaciado.ts`, `radios.ts`, `sombras.ts`) antes de tocar pantallas.
2. **Componentes base:** boton, campo de texto, chip, insignia, tarjeta, avatar y barra inferior se construyen en `src/compartido/componentes/` siguiendo los patrones de Stitch (borde de tinta 2px + sombra solida).
3. **Pantallas por fase:** cada pantalla usa el diseno de su carpeta como referencia visual y anade estados que Stitch no muestra (carga, error, vacio, sin conexion, validacion).
4. **Textos siempre traducidos:** ningun texto del HTML se copia directamente; se usan claves de `src/i18n/es.json` y `src/i18n/en.json`.
5. **Fuentes e iconos:** Stitch usa `Permanent Marker`, `Truculenta`, `Spline Sans Mono` (Google Fonts) y `Material Symbols Outlined`. Habra que decidir que fuentes/iconos se instalan en Expo (requiere aprobacion para anadir dependencias); hasta entonces se usan tipografias del sistema.

## Notas y decisiones detectadas en el diseno

- **Nombre de la app:** se usa **DadoMatch** como nombre visible provisional (23/12/2026), centralizado en una variable global `NOMBRE_APP`; el proyecto tecnico sigue siendo GamesPairing. Revisar el nombre definitivo antes de publicar.
- **Component sticker sheet:** `dadomatch_design_system.md` menciona archivos en `components/` (`avatar.html`, `button.html`, `card.html`, `chip.html`, `typography.html`) que **no vienen incluidos** en este ZIP. Si se necesitan, hay que exportarlos aparte.
- **Avatar con IA:** `foto_y_avatar_ia` incluye generacion de avatar doodle con IA (clase, objeto, vibra). **Pospuesto** para despues del MVP (23/12/2026).
- **Datos de ejemplo:** nombres, edades, juegos y ciudades de las capturas son ficticios; no se usan como datos reales.
- **Privacidad:** el diseno muestra zona y distancia aproximada ("Madrid - Centro", "A 1,8 km"), alineado con la regla de nunca mostrar ubicacion exacta.
- **Revision de seguridad:** se reviso el HTML/MD exportado y no contiene claves, tokens ni secretos; solo enlaces a Google Fonts, Tailwind CDN e imagenes. Las menciones a `password` son campos y scripts del formulario.
- **Peso:** la exportacion actual ocupa unos 41 MB en `docs/disenos/` (ZIP de 21 MB + carpeta descomprimida). Si se quiere aligerar el repo, se pueden convertir capturas/imagenes a WebP o dejar solo las capturas y prescindir del ZIP duplicado.
- **Login y registro:** los disenos muestran solo **Google** (no Apple), no piden fecha de nacimiento ni consentimiento RGPD explicito en el registro, y no tienen campo de repetir contrasena. Se mantienen la verificacion +18, el consentimiento y el flujo actual; hay que decidir que hacer con Apple.
- **Recuperar acceso:** el diseno propone un enlace magico por correo para crear una nueva contrasena. **Posuesto para despues del MVP** (23/12/2026): falta implementar pantalla, deep link de vuelta y nueva contrasena con `resetPasswordForEmail`.
- **Onboarding de 4 pasos:** **aprobado para el MVP** (23/12/2026), incluye barra de progreso y boton "Saltar". Hay que decidir si es obligatorio para marcar `perfil_completo`, si "Saltar" deja el perfil incompleto y como encaja con el consentimiento actual.
- **Avatar con IA:** **pospuesto para despues del MVP** (23/12/2026); en el MVP solo se sube foto.
- **Campos del onboarding que no estan en la BD:** rol habitual (Jugador/Master/Ambos), ambiente que busca, "quiero probar" separado de "tengo", clase D&D, radio de busqueda y barrio/ciudad escrito a mano. Requieren migracion/RLS (con aprobacion) o adaptar el diseno al modelo actual.
- **Zona y radio:** el paso 2 pide ciudad o barrio y un radio de 2 a 50 km. Hay que definir como se convierte la zona escrita en coordenadas redondeadas (geocodificacion o seleccion manual) sin guardar ubicacion exacta.
