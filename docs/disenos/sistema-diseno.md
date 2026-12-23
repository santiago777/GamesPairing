# Sistema de diseno (DadoMatch / Stitch)

Tokens y reglas extraidos de `stitch/exportaciones/stitch_tabletop_match_mobile_app/dadomatch_design_system.md` y de las capturas de pantalla. Fuente original: diseno "DadoMatch" hecho en Google Stitch.

## Estilo y estado de implementacion

**Estado (23 de diciembre de 2026):** tokens implementados en `src/compartido/tema/` y componentes base en `src/compartido/componentes/`. En el MVP solo se usa el tema claro; la paleta oscura de mas abajo queda para despues del MVP. Mapa de pantallas implementadas en [README.md](README.md).

Estilo: **cuaderno de aventuras ilustrado a mano alzada** con inspiracion D&D. Papel pergamino calido, tinta carbon, bordes de `2px`, sombras solidas sin difuminar (efecto pegatina/carta recortada) y pilulas de color para tipos de juego.

## Colores

### Base
| Token | Hex | Uso |
| --- | --- | --- |
| `paper` | `#FAF5EB` | Fondo principal tipo pergamino |
| `ink` | `#251916` | Texto, bordes, sombras solidas |
| `tagRol` | `#EDE9FE` | Pilula Rol |
| `tagMesa` | `#FEF3C7` | Pilula Juegos de mesa |
| `tagTcg` | `#CCFBF1` | Pilula TCG |
| `success` | `#15803D` | Exito |
| `warning` | `#B45309` | Aviso |

### Tema claro (principal)
| Token | Hex |
| --- | --- |
| `primary` | `#A6331B` |
| `onPrimary` | `#FFFFFF` |
| `primaryContainer` | `#C84B31` |
| `onPrimaryContainer` | `#FFFBFF` |
| `secondary` | `#8C4D3F` |
| `onSecondary` | `#FFFFFF` |
| `secondaryContainer` | `#FEAD9B` |
| `onSecondaryContainer` | `#793E31` |
| `tertiary` | `#00647D` |
| `onTertiary` | `#FFFFFF` |
| `tertiaryContainer` | `#007F9D` |
| `onTertiaryContainer` | `#FAFDFF` |
| `error` | `#BA1A1A` |
| `onError` | `#FFFFFF` |
| `errorContainer` | `#FFDAD6` |
| `onErrorContainer` | `#93000A` |
| `background` | `#FFF8F6` |
| `onBackground` | `#251916` |
| `surface` | `#FFF8F6` |
| `surfaceDim` | `#ECD5D0` |
| `surfaceBright` | `#FFF8F6` |
| `surfaceContainerLowest` | `#FFFFFF` |
| `surfaceContainerLow` | `#FFF0EE` |
| `surfaceContainer` | `#FFE9E5` |
| `surfaceContainerHigh` | `#FBE3DE` |
| `surfaceContainerHighest` | `#F5DDD9` |
| `onSurface` | `#251916` |
| `surfaceVariant` | `#FDDBD4` |
| `onSurfaceVariant` | `#58413C` |
| `outline` | `#8C716B` |
| `outlineVariant` | `#E0BFB9` |
| `inverseSurface` | `#3B2D2A` |
| `inverseOnSurface` | `#FFEDE9` |
| `inversePrimary` | `#FFB4A4` |
| `shadow` | `#000000` |
| `scrim` | `#000000` |

### Tema oscuro (definido, no usado aun en las capturas)
| Token | Hex |
| --- | --- |
| `primary` | `#FFB4A4` |
| `onPrimary` | `#640D00` |
| `primaryContainer` | `#C84B31` |
| `onPrimaryContainer` | `#FFFBFF` |
| `secondary` | `#FFB4A4` |
| `onSecondary` | `#532116` |
| `secondaryContainer` | `#72392C` |
| `onSecondaryContainer` | `#F4A493` |
| `tertiary` | `#77D2F3` |
| `onTertiary` | `#003544` |
| `tertiaryContainer` | `#007F9D` |
| `onTertiaryContainer` | `#FAFDFF` |
| `error` | `#FFB4AB` |
| `onError` | `#690005` |
| `errorContainer` | `#93000A` |
| `onErrorContainer` | `#FFDAD6` |
| `background` | `#1C110E` |
| `onBackground` | `#F5DDD9` |
| `surface` | `#1C110E` |
| `surfaceDim` | `#1C110E` |
| `surfaceBright` | `#443633` |
| `surfaceContainerLowest` | `#160B09` |
| `surfaceContainerLow` | `#251916` |
| `surfaceContainer` | `#291D1A` |
| `surfaceContainerHigh` | `#342724` |
| `surfaceContainerHighest` | `#40312E` |
| `onSurface` | `#F5DDD9` |
| `surfaceVariant` | `#58413C` |
| `onSurfaceVariant` | `#E0BFB9` |
| `outline` | `#A78A84` |
| `outlineVariant` | `#58413C` |
| `inverseSurface` | `#F5DDD9` |
| `inverseOnSurface` | `#3B2D2A` |
| `inversePrimary` | `#AA361E` |

## Tipografia

Combinacion de **Permanent Marker** (titulares y nombres, nunca en parrafos largos), **Truculenta** (texto, listas y controles) y **Spline Sans Mono** (nivel, distancia, horarios). Todas son de Google Fonts.

| Estilo | Familia | Tamano | Peso | Interlineado | Tracking |
| --- | --- | --- | --- | --- | --- |
| `displayLarge` | Permanent Marker | 40 | 400 | 46 | 0 |
| `displayLargeMobile` | Permanent Marker | 28 | 400 | 34 | 0 |
| `headlineLarge` | Permanent Marker | 34 | 400 | 40 | 0 |
| `headlineLargeMobile` | Permanent Marker | 24 | 400 | 30 | 0 |
| `headlineMedium` | Permanent Marker | 20 | 400 | 26 | 0 |
| `titleLarge` | Truculenta | 20 | 700 | 26 | 0 |
| `titleMedium` | Truculenta | 16 | 700 | 22 | 0.1 |
| `bodyLarge` | Truculenta | 16 | 400 | 24 | 0.1 |
| `bodyMedium` | Truculenta | 14 | 400 | 20 | 0.1 |
| `labelLarge` | Truculenta | 14 | 700 | 18 | 0.2 |
| `labelSmall` | Spline Sans Mono | 12 | 600 | 16 | 0.3 |

Uso movil recomendado: `headlineLargeMobile` para titulos de pantalla, `headlineMedium` para titulos de tarjeta, `bodyMedium`/`bodyLarge` para textos y `labelSmall` para metadatos (`Nvl. 18`, `A 1,8 km`).

## Espaciado

Rejilla base de `4px`, margen lateral `16px`, pantalla de referencia `390px` de ancho.

| Token | Valor |
| --- | --- |
| `xs` | 4 |
| `sm` | 8 |
| `md` | 12 |
| `lg` | 16 |
| `xl` | 24 |
| `section` | 32 |
| `pageMargin` | 16 |

## Radios

| Token | Valor | Uso |
| --- | --- | --- |
| `sm` | 6 | Detalles pequenos |
| `base` | 12 | Controles |
| `md` | 16 | Tarjetas |
| `lg` | 20 | Contenedores grandes |
| `xl` | 24 | Modales |
| `full` | 9999 | Pilulas y botones |

## Bordes y sombras

- **Borde de tinta:** `2px` solido color `ink` (`#251916`) en tarjetas, botones, campos e insignias.
- **Sombra solida principal:** `3px 3px 0px #251916` en tarjetas y boton primario.
- **Sombra solida secundaria:** `2px 2px 0px #251916` en pilulas interactivas.
- **Anidados:** dentro de una tarjeta, los elementos internos usan fondo plano o borde suave sin sombra dura.
- En React Native la sombra solida se implementa con un contenedor desplazado o `shadowOffset` con `shadowOpacity: 1`, `shadowRadius: 0` (iOS) + `elevation`/vista desplazada (Android) para que se vea igual en ambas plataformas.

## Movimiento

| Interaccion | Duracion | Curva |
| --- | --- | --- |
| Cambio de estado | 120 ms | ease-out |
| Entrada de tarjeta | 240 ms | cubic-bezier(0.2, 0, 0, 1) |
| Salida de tarjeta | 180 ms | cubic-bezier(0.3, 0, 1, 1) |

Al pulsar un boton con sombra dura, se desplaza `2px` en X/Y y reduce la sombra para dar sensacion fisica de clic.

## Componentes observados en los disenos

- **Barra superior:** logo circular con dado D20 a la izquierda + nombre "DadoMatch" en Permanent Marker; a la derecha boton "Vista previa" (pildora blanca con borde de tinta) y boton de ajustes circular.
- **Barra inferior fija:** tres pestanas (Explorar, Matches con badge de no leidos, Mi Ficha). La activa es una pildora roja `primary` con icono y texto blanco; las inactivas van sin fondo.
- **Cabecera de pantalla:** titulo manuscrito subrayado con trazo rojo irregular.
- **Pilulas de categoria:** fondo pastel (`tagRol`, `tagMesa`, `tagTcg`), borde de tinta `2px`, radio completo, icono + texto.
- **Botones principales:** pildora `primary` con texto blanco, icono, borde de tinta y sombra solida `3px 3px 0`.
- **Botones circulares de accion:** Descubrir tiene 4 (descartar, deshacer, superlike, aceptar) con fondos blanco/amarillo/rojo.
- **Tarjeta de perfil:** tarjeta grande redondeada con borde `2px` y sombra solida; arriba imagen ilustrada con chips superpuestos (distancia/modalidad, nivel/clase), abajo nombre manuscrito, descripcion, juegos que tiene y "quiere probar".
- **Campos de formulario:** fondo crema claro, borde de tinta, radio `full` o `12px`, etiqueta encima en Truculenta bold.
- **Chips seleccionables:** borde de tinta; seleccionado en `primary` con texto blanco; no seleccionado en fondo claro.
- **Tarjetas de chat:** mensaje recibido en blanco con borde de tinta; mensaje propio en `primary` con texto blanco; hora en monoespaciada; chips de respuesta rapida.
- **Modal de match critico:** fondo oscurecido, tarjeta centrada con borde y sombra, insignia "20 NATURAL - ¡CRITICO!", avatares enfrentados con dado rojo en medio, juegos en comun y dos acciones.
- **Filtros:** sliders y filas de chips; boton inferior fijo "Aplicar filtros (N cerca)".

## Voz y contenido

- Tono cercano, jugon y directo.
- Terminos: **"Ficha"** (no perfil tecnico), **"Partidas"** / **"Echar una partida"**, **"Juegos que tengo"**, **"Quiero probar"**, **"Match"**.
- Capitalizacion tipo oracion en titulos, botones y etiquetas.
- Números y distancias compactos y en monoespaciada: `"A 2,4 km"`, `"Nvl. 12"`, `"Sabados tarde"`.
- Todo el texto de la app debe existir en `src/i18n/es.json` y `src/i18n/en.json`; el tono jugon se replica en ingles.
