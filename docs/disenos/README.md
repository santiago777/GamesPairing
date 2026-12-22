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
            ├── explorar/
            │   ├── screen.png                                   # Captura 390x884
            │   └── code.html                                    # Referencia HTML/Tailwind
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
            │   └── code.html
            └── foto_y_avatar_ia/
                ├── screen.png
                └── code.html
```

El ZIP original se conserva como copia intacta de la exportacion. El HTML de Stitch es **solo referencia**: es web (HTML + Tailwind) y no se copia a React Native; sirve para consultar medidas, colores, jerarquia y textos.

## Mapa de pantallas: diseno ↔ app

| Diseno Stitch | Ruta / pantalla de la app | Fase | Estado |
| --- | --- | --- | --- |
| `ficha_de_jugador` | Mi ficha / perfil (`app/perfil.tsx`, por crear) | Fase 4 | Pendiente |
| `editar_ficha_y_juegos` | Editar ficha (`app/perfil/editar.tsx` o similar, por crear) | Fase 4 | Pendiente |
| `foto_y_avatar_ia` | Foto y avatar (`app/perfil/avatar.tsx` o modal, por crear) | Fase 4 | Pendiente de decidir alcance del avatar IA |
| `explorar` | Descubrir / tarjetas (`app/descubrir.tsx` o pestana, por crear) | Fase 5 | Pendiente |
| `filtros_de_b_squeda` | Filtros de descubrimiento (modal o `app/descubrir/filtros.tsx`) | Fase 5 | Pendiente |
| `match_cr_tico` | Aviso de coincidencia mutua (modal dentro de descubrir/coincidencias) | Fase 5-6 | Pendiente |
| `matches_y_chat` | Coincidencias y chat (`app/coincidencias.tsx`, `app/chat/[id].tsx`) | Fase 6 | Pendiente |
| — | Iniciar sesion, registro, consentimiento y politica de privacidad ya existen con estilos provisionales | Fase 3 | Existentes, sin diseno Stitch; se alinearan con los tokens |

## Como se usaran los disenos

1. **Tokens primero:** `sistema-diseno.md` pasa a `src/compartido/tema/` (`colores.ts`, `tipografia.ts`, `espaciado.ts`, `radios.ts`, `sombras.ts`) antes de tocar pantallas.
2. **Componentes base:** boton, campo de texto, chip, insignia, tarjeta, avatar y barra inferior se construyen en `src/compartido/componentes/` siguiendo los patrones de Stitch (borde de tinta 2px + sombra solida).
3. **Pantallas por fase:** cada pantalla usa el diseno de su carpeta como referencia visual y anade estados que Stitch no muestra (carga, error, vacio, sin conexion, validacion).
4. **Textos siempre traducidos:** ningun texto del HTML se copia directamente; se usan claves de `src/i18n/es.json` y `src/i18n/en.json`.
5. **Fuentes e iconos:** Stitch usa `Permanent Marker`, `Truculenta`, `Spline Sans Mono` (Google Fonts) y `Material Symbols Outlined`. Habra que decidir que fuentes/iconos se instalan en Expo (requiere aprobacion para anadir dependencias); hasta entonces se usan tipografias del sistema.

## Notas y decisiones detectadas en el diseno

- **Nombre de la app:** el diseno usa "DadoMatch" y "DADO MATCH". El proyecto se llama **GamesPairing**. Hay que decidir si DadoMatch es solo nombre de trabajo del diseno o si se cambia la marca.
- **Component sticker sheet:** `dadomatch_design_system.md` menciona archivos en `components/` (`avatar.html`, `button.html`, `card.html`, `chip.html`, `typography.html`) que **no vienen incluidos** en este ZIP. Si se necesitan, hay que exportarlos aparte.
- **Avatar con IA:** `foto_y_avatar_ia` incluye generacion de avatar doodle con IA (clase, objeto, vibra). No esta en el alcance del plan actual ni en la base de datos; hay que decidir si entra en el MVP o queda como mejora futura.
- **Datos de ejemplo:** nombres, edades, juegos y ciudades de las capturas son ficticios; no se usan como datos reales.
- **Privacidad:** el diseno muestra zona y distancia aproximada ("Madrid - Centro", "A 1,8 km"), alineado con la regla de nunca mostrar ubicacion exacta.
- **Revision de seguridad:** se reviso el HTML/MD exportado y no contiene claves, tokens ni secretos; solo enlaces a Google Fonts, Tailwind CDN e imagenes.
- **Peso:** la exportacion completa ocupa unos 17 MB, sobre todo por imagenes PNG de los avatares. Si se quiere aligerar el repo, se pueden convertir a WebP o dejar solo las capturas.
