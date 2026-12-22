---
name: "DadoMatch"
description: "Sistema de diseño estilo cuaderno de aventuras ilustrado a mano alzada con inspiración D&D para conectar jugadores de rol, juegos de mesa y TCG."
---

## Overview

DadoMatch es una aplicación móvil (iOS y Android) pensada para conectar cara a cara o en línea a personas apasionadas por el rol de mesa, los juegos de mesa modernos y los juegos de cartas coleccionables (TCG). Su personalidad visual combina la calidez táctil de un cuaderno de personaje dibujado a mano con la agilidad de una app social de descubrimiento por tarjetas.

El estilo apuesta por un acabado **doodle editorial con inspiración de fantasía ligera**: fondos de papel pergamino cálido, bordes de tinta oscura de `2px`, sombras sólidas sin difuminar que recuerdan a pegatinas y cartas recortadas, titulares con trazo de rotulador y píldoras de color vivo para distinguir al instante qué juega cada persona.

## Colors

La paleta parte de un lienzo neutro cálido tipo papel de archivo (`#FFF8F6` y `#FAF5EB`) con tinta carbón profunda (`#251916`) para garantizar lectura inmediata en móvil, reservando un rojo dado D20 (`#A6331B`) para la acción principal y etiquetas de categoría en tonos vivos y legibles para diferenciar Rol, Juegos de Mesa y TCG.

- **Primary:** Rojo dado D20 para acciones principales de conexión, estados activos y acentos de marca.
- **Secondary & Tertiary:** Terracota suave y azul arcano para controles secundarios, insignias de modalidad (presencial/online) y estados de disponibilidad.
- **Category Pills (Rol / Mesa / TCG):** Tonos pastel tintados con borde de tinta oscura para escaneo rápido en tarjetas y fichas.
- **Status:** Verde éxito, ámbar aviso y rojo error reservados exclusivamente para feedback funcional.

```yaml
colors:
  paper-warm: "#FAF5EB"
  ink: "#251916"
  tag-rol: "#EDE9FE"
  tag-board: "#FEF3C7"
  tag-tcg: "#CCFBF1"
  success: "#15803D"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#A6331B"
    on-primary: "#FFFFFF"
    primary-container: "#C84B31"
    on-primary-container: "#FFFBFF"
    secondary: "#8C4D3F"
    on-secondary: "#FFFFFF"
    secondary-container: "#FEAD9B"
    on-secondary-container: "#793E31"
    tertiary: "#00647D"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#007F9D"
    on-tertiary-container: "#FAFDFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFF8F6"
    on-background: "#251916"
    surface: "#FFF8F6"
    surface-dim: "#ECD5D0"
    surface-bright: "#FFF8F6"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#FFF0EE"
    surface-container: "#FFE9E5"
    surface-container-high: "#FBE3DE"
    surface-container-highest: "#F5DDD9"
    on-surface: "#251916"
    surface-variant: "#FDDBD4"
    on-surface-variant: "#58413C"
    outline: "#8C716B"
    outline-variant: "#E0BFB9"
    inverse-surface: "#3B2D2A"
    inverse-on-surface: "#FFEDE9"
    inverse-primary: "#FFB4A4"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#FFB4A4"
    on-primary: "#640D00"
    primary-container: "#C84B31"
    on-primary-container: "#FFFBFF"
    secondary: "#FFB4A4"
    on-secondary: "#532116"
    secondary-container: "#72392C"
    on-secondary-container: "#F4A493"
    tertiary: "#77D2F3"
    on-tertiary: "#003544"
    tertiary-container: "#007F9D"
    on-tertiary-container: "#FAFDFF"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#1C110E"
    on-background: "#F5DDD9"
    surface: "#1C110E"
    surface-dim: "#1C110E"
    surface-bright: "#443633"
    surface-container-lowest: "#160B09"
    surface-container-low: "#251916"
    surface-container: "#291D1A"
    surface-container-high: "#342724"
    surface-container-highest: "#40312E"
    on-surface: "#F5DDD9"
    surface-variant: "#58413C"
    on-surface-variant: "#E0BFB9"
    outline: "#A78A84"
    outline-variant: "#58413C"
    inverse-surface: "#F5DDD9"
    inverse-on-surface: "#3B2D2A"
    inverse-primary: "#AA361E"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

La tipografía combina el carácter manuscrito de **Permanent Marker** en titulares y nombres de personaje con la legibilidad ágil de **Truculenta** en biografías, listas de juegos y controles, más **Spline Sans Mono** para estadísticas de nivel, distancias y horarios. Nunca se usa la fuente de rotulador en párrafos largos ni etiquetas pequeñas.

```yaml
typography:
  display-lg:
    fontFamily: "Permanent Marker"
    fontSize: 40px
    fontWeight: 400
    lineHeight: 46px
    letterSpacing: 0px
  display-lg-mobile:
    fontFamily: "Permanent Marker"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: 0px
  headline-lg:
    fontFamily: "Permanent Marker"
    fontSize: 34px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: 0px
  headline-lg-mobile:
    fontFamily: "Permanent Marker"
    fontSize: 24px
    fontWeight: 400
    lineHeight: 30px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Permanent Marker"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Truculenta"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Truculenta"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 22px
    letterSpacing: 0.1px
  body-lg:
    fontFamily: "Truculenta"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0.1px
  body-md:
    fontFamily: "Truculenta"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Truculenta"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
```

## Layout & Spacing

Diseño mobile-first sobre una rejilla fluida de 1 columna (`390px` de referencia) con márgenes laterales de `16px` y ritmo base de `4px` (`8px` para separación interna de componentes, `16px`–`24px` entre bloques de ficha). La barra superior fija muestra la marca y acciones globales, y la barra inferior fija ofrece acceso directo a Explorar, Matches y Mi Ficha.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

La jerarquía visual se construye mediante **bordes de tinta de `2px`** (`border-2 border-ink`) combinados con **sombras sólidas sin difuminado** (`shadow-[3px_3px_0px_#251916]` en tarjetas principales y botones primarios, `shadow-[2px_2px_0px_#251916]` en píldoras interactivas). Los elementos anidados dentro de una tarjeta usan fondos planos o bordes suaves sin sombra dura para evitar ruido visual.

## Shapes

Las tarjetas de ficha y contenedores principales emplean esquinas generosas (`16px`–`20px`) que evocan cartas de juego redondeadas, mientras que las etiquetas de juegos, insignias de modalidad y botones principales utilizan cápsula completa (`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 16px
  lg: 20px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Las interacciones responden con un rebote táctil breve, como apoyar una carta o lanzar un dado sobre la mesa. Los botones con sombra dura se desplazan ligeramente al pulsar (`translate-x-[2px] translate-y-[2px]`) y reducen su sombra para dar sensación física de clic.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  card-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  card-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tono:** Cercano, jugón, divertido y directo, como hablar con alguien en tu tienda de juegos local o en una mesa de rol entre amigos.
- **Capitalización:** Tipo oración en títulos, botones y etiquetas (`"Editar mi ficha"`, `"Añadir juego"`).
- **Terminología:** Se usa **"Ficha"** (no perfil técnico), **"Partidas"** o **"Echar una partida"** (no sesiones/eventos), **"Juegos que tengo"** y **"Quiero probar"**, y **"Match"** para conexiones mutuas.
- **Etiquetas de acción:** Verbos claros orientados a resultado (`"Editar ficha"`, `"Añadir juego"`, `"Enviar saludo"`).
- **Números y distancias:** Formato compacto con fuente monoespaciada (`"A 2,4 km"`, `"Nvl. 12"`, `"Sábados tarde"`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Avatar** → `@components/avatar.html` — `avatar-image`, `avatar-editable`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
