# Design system — gestionarequipos.com

Guía de diseño visual del sitio. Para la arquitectura técnica, consulta [ARCHITECTURE.md](ARCHITECTURE.md).

Estética: **editorial cálida**. Sensación de papel y libro de no-ficción de negocio, con calidez humana (terracota y la madera de las piezas) sobre una base de credibilidad profesional (el azul de la portada). Evita deliberadamente el frío corporativo (azul+gris) y el "AI slop" (gradientes morados, azul SaaS).

### Concepto: el tangram

La portada del libro (`assets/img/portada.png`) parte del tangram: siete piezas que, **sin cambiar su forma**, se organizan de distintas maneras para crear múltiples figuras. Es la metáfora del libro: cada persona aporta un valor único; la efectividad consiste en aprovechar sus fortalezas y alinearlas hacia un objetivo común.

En la web el concepto se traslada **solo a través de la propia portada y del color** (azul de la cubierta, madera clara de las piezas), con fondos planos sin degradados. No se dibujan piezas de tangram en CSS/SVG: se probó y no aportaba.

---

## Paleta

Tokens definidos en `assets/scss/main.scss`. **Dos familias y nada más, ambas sacadas de la portada**:

- **Azul** (tono ≈208°): el fondo de la cubierta. Estructura y autoridad. Hay **un solo azul** en todo el sitio, en cuatro intensidades; no introduzcas otros navys.
- **Cálidos** (tono ≈17–25°): el terracota (acento) y la madera de las piezas (atmósfera).

Ambas familias son casi complementarias: el azul ordena, lo cálido da vida. Los neutros van tintados hacia ellas, nunca grises puros.

| Token | Hex | Rol |
|---|---|---|
| `$navy-deep` | `#0a2238` | Fondo del footer, sombras (`rgba($navy-deep, …)`) |
| `$navy` | `#17334c` | **Tinta.** Titulares, texto de marca, título del hero, menú. `$secondary` es un alias suyo |
| `$navy-mid` | `#244b67` | **Superficies azules.** Índice `#libro-contenido`, tarjeta de `#newsletter`, botón `.resource-link`, página `/herramientas/` |
| `$navy-light` | `#2c5e7f` | Luz central de la portada. Reservado para hover sobre superficies azules |
| `$primary` (terracota) | `#aa4c26` | **Acento.** Calidez, lo humano del liderazgo |
| `$terracotta-light` | `#c8694a` | Hover de enlaces sobre el footer |
| `$tile` | `#e2d2c6` | Madera clara de las piezas. Soporte tras la portada; acento sobre superficies azules |
| `$tile-dark` | `#d6bcaf` | Bordes/marcos sobre tile, cara en sombra de la pieza |
| `$terracotta-pale` | `#f3e8e2` | Madera muy lavada: fondo del hero y de `#autor` |
| `$cream` | `#faf8f5` | Fondo principal (sensación papel) |
| `$black` | `#1a232d` | Texto cuerpo: negro tintado del azul de la portada |

### Regla de oro del acento

El terracota es **acento, no color base**. Si aparece en todo, deja de ser acento. Resérvalo para:

- Labels de sección (`.libro-label`, `.autor-label`, etc.) y su borde inferior
- `<strong>` dentro de titulares
- CTA principal (botón newsletter)
- Estados activos/hover (p. ej. hover de enlaces y botones)
- Enlaces

**Excepción: sobre superficies azules (`$navy-mid`)** —el índice y la tarjeta de la newsletter— el terracota no alcanza contraste como texto (≈2.5:1). Ahí el acento textual es la madera de las piezas (`$tile`, 6.3:1): labels, números de parte y capítulo, guiones. El terracota sí puede aparecer como **relleno** (botón con texto blanco, 5.6:1) o borde.

**No** lo uses para elementos repetidos en masa (viñetas de listas, bordes de todas las tarjetas a la vez). Para esos casos usa la cerámica (`$tile`) translúcida — aporta calidez sin saturar.

### La madera de las piezas da atmósfera

`$tile` (y su versión más lavada `$terracotta-pale`) es el color de las piezas de la portada. Úsalo para romper la alternancia papel↔azul:
- Fondo del hero `#libro` y de la sección `#autor` (`$terracotta-pale`)
- Bloque de soporte tras la portada del libro en el hero
- Acento y detalles cálidos sobre el azul del índice

---

## Ritmo de fondos

Las secciones alternan fondos para crear ritmo vertical:

```
hero #libro             → $terracotta-pale (tono claro de las piezas), plano: la portada azul destaca como objeto
#libro-contenido        → azul de la portada ($navy-mid), plano: índice del libro por partes
#resources-summary      → blanco (#fff) / #resources-detail → cream
/biblioteca/ (Biblioteca)  → blanco
/herramientas/          → $navy-mid (el "taller"), luego la newsletter
#newsletter             → cream, con tarjeta interior $navy-mid (el mismo azul del índice)
#autor                  → $terracotta-pale (cerámica lavada)
.site-footer            → $navy-deep (el azul de la portada en su tono más oscuro), borde superior terracota de 3px
```

En escritorio el hero ocupa exactamente la pantalla bajo la cabecera y debe verse **entero** (texto, portada y "Descubre el libro") incluso en portátiles: los rellenos y el alto de la portada escalan con el alto del viewport (`svh`), y el texto se compacta en pantallas bajas.

El hero invierte la cubierta (piezas claras de fondo, título en la tinta azul `$navy`, soporte de madera tras el libro) para que la portada azul contraste; el índice entra en el azul de la cubierta. Se probó el hero en azul: la portada se fundía con el fondo. Mantén la alternancia y evita dos fondos iguales seguidos.

El **footer** (`$navy-deep`, borde superior terracota) cierra la página: tras la cerámica de `#autor` el salto a oscuro da un cierre con peso. El azul del índice y el del footer son el mismo color en dos intensidades: enmarcan el contenido sin competir entre sí.

---

## Tipografía

| Uso | Familia | Notas |
|---|---|---|
| Titulares (h1–h6) | **Aleo** (serif) | weight 700–800, `letter-spacing: -0.02em` en grandes |
| Cuerpo | **Mulish** (sans) | `line-height: 1.75`, base ~1.05rem |
| Labels / overline | Mulish | 0.68–0.7rem, weight 800, `letter-spacing: 0.18em`, mayúsculas, color terracota |
| Título del libro (hero) | **Mulish 900** (`$font-display`) | Eco de Avenir Black de la cubierta. Mayúsculas, `$navy`, `letter-spacing: 0.06em`, `line-height: 0.9`. Su tinta mide 6.1em: el tamaño se fija para que **mida exactamente lo mismo que el texto de debajo** (`$hero-measure`, 36rem; en `lg`, el ancho de columna) y no sobresalga a la derecha. No se reduce en pantallas bajas: lo que se compacta ahí es el resto del texto. Solo para "EFECTIVOS" |
| Subtítulo serif (hero), títulos y preguntas del índice | **Crimson Pro** (`$font-serif-cover`) | Eco de Minion Pro de la cubierta. "gestionar equipos" en cursiva terracota |

Carga vía Google Fonts CDN (ver `head/css.html`). **Crimson Pro y Mulish 900 en mayúsculas son exclusivas del bloque del libro** (mundo de la portada); el resto del sitio mantiene Aleo + Mulish, en línea con el logotipo.

---

## Contraste y accesibilidad

Mínimos para texto pequeño (< 1rem), todos ≥ 4.5:1 (AA):

| Texto | Sobre | Mínimo |
|---|---|---|
| `rgba(#fff, …)` | `$navy-mid` | 0.72 (índice: capítulos 0.84, preguntas 0.88; newsletter 0.8) |
| `rgba($cream, …)` | `$navy-deep` (footer) | 0.6 |
| `rgba($black, …)` | blanco / cream / `$terracotta-pale` | 0.66 |
| `rgba($navy, …)` | cream / `$terracotta-pale` | 0.7 |
| `$tile` | `$navy-mid` | sólido (6.3:1) |
| `$primary` | claros | sólido (≈4.6–5.6:1) |

> Las advertencias de `color-contrast` al compilar provienen de los botones de Bootstrap (`#198754`, `#dc3545`), no del diseño propio.

---

## Forma y profundidad

- **Sin esquinas redondeadas** por defecto: `$enable-rounded: false`, `$radius: 0`. Aspecto editorial/anguloso. Excepción puntual: el `border-radius: 6px` del `.availability-badge`.
- **Sombras**: tintadas con el azul de la portada (`rgba($navy, …)` o `rgba($navy-deep, …)`), nunca negro.
- **Marcos decorativos**: bloque `$tile` (madera de las piezas) desplazado tras la portada (`#libro .cover-frame::before`, medido sobre la portada para que la acompañe cuando se reduce) y marco con borde tras la foto del autor. Patrón de "objeto sobre soporte".
- **Hover de portada/foto**: `translateY(-6px)` con transición suave.
- **Fichas de herramienta** (`.tool-item`, en la página `$navy-mid` de `/herramientas/`): la captura apaisada de la herramienta va sobre el soporte de madera desplazado (`.tool-preview::before`, el mismo patrón de "objeto sobre soporte"), con el texto al lado. Sobre ese azul rigen las reglas de la excepción: labels, etiquetas de uso y enlace secundario en `$tile`; el terracota solo como relleno del botón "Abrir la herramienta". Con varias herramientas, las filas se separan con una línea `rgba($tile, 0.2)` y la captura alterna de lado en escritorio.
- **Portadas de la biblioteca a todo color** (`a.book-item`): sin filtros ni velos; al hover/focus la portada sube `translateY(-4px)`, gana sombra tintada y el título pasa a terracota. Se probó un duotono `$navy-mid` para cohesionar la rejilla y se descartó: las portadas deben reconocerse.

---

## Movimiento

Solo CSS (no hay JS). Comedido:
- `scroll-behavior: smooth`
- Transiciones de 0.2–0.35s en color, fondo y `transform` (hover)
- `@keyframes pulse` en el `.badge-dot` de disponibilidad del libro (único elemento animado de forma continua)

---

## Al añadir o modificar diseño

1. Usa los tokens de `main.scss`, nunca hardcodees hex nuevos sin justificarlos aquí.
2. Respeta la regla del acento: terracota selectivo, cerámica (`$tile`) para calidez de relleno.
3. Mantén la alternancia de fondos.
4. Contraste: respeta los mínimos de la tabla de accesibilidad.
5. Un solo azul: usa la rampa `$navy-*`; no añadas otros azules.
6. Crea un `.scss` por sección e impórtalo en `main.scss` (ver ARCHITECTURE.md).
