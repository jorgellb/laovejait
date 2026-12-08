# Identidad «Cuadro de comunicaciones» — plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Sustituir la estética neón por la identidad «Cuadro de comunicaciones»: armario gris claro, equipos negros, etiquetas de rotuladora, color según el código T568B, Archivo + Martian Mono y un panel de parcheo animado en la portada.

**Architecture:** Los colores viven en custom properties de `globals.css`. `:root` define el armario (tema claro) y la clase `.rack` vuelve a definir los mismos tokens en oscuro, así que cualquier componente dentro de un equipo negro se invierte sin cambiar de clases. `[data-layer="…"]` fija `--layer`/`--layer-ink` para el color de cada capa. Las animaciones son CSS: arranque por tiempo, revelado ligado al scroll tras `@supports` y siempre dentro de `prefers-reduced-motion: no-preference`.

**Tech Stack:** Next.js 16.5 App Router, React 19.3, Tailwind v4 (`@theme inline`), `next/font/google`, `node --test` con `--experimental-strip-types`, oxlint y oxfmt.

**Spec:** `docs/superpowers/specs/2026-12-08-cuadro-comunicaciones-design.md`

## Global Constraints

- Hex de la paleta, exactos: armario `#CDD1CE`, chapa clara `#E2E5E2`, negro rack `#121416`, tinta `#121416`, grafito `#454B48`, cinta `#F7F7F2`, pares vivos azul `#2C64B0` · naranja `#E2702B` · verde `#2E9455` · marrón `#8A5A38`, LED enlace `#3BD16F`, LED actividad `#F5A623`.
- Variantes de texto sobre el armario (corregidas para ≥ 4,5:1): azul `#1F4F93`, naranja `#8A3C0C`, verde `#175F33`, marrón `#6A4429`. Las variantes de texto dentro de `.rack` son: azul `#6FA3EC`, naranja `#F08A45`, verde `#4CC27A`, marrón `#C9936A`.
- Capas → par: `infra` → azul, `redes` → naranja, `seguridad` → verde, `datos` → marrón.
- Los pares vivos y los LED solo van sobre negro rack. Sobre el gris se usan las variantes de texto.
- Tipografía: Archivo variable con ejes `wdth` + `wght`; titulares a `wdth 72` y `wght 760`; cuerpo `wdth 100` y `wght 400`. Martian Mono variable para etiquetas. Geist se retira.
- No cambian textos, rutas, metadatos SEO ni archivos de imagen.
- Toda animación con movimiento se declara dentro de `@media (prefers-reduced-motion: no-preference)`. Sin ella, el estado por defecto es el final. Lo ligado al scroll va además tras `@supports ((animation-timeline: view()) and (animation-range: entry))`.
- Nada parpadea de forma indefinida: los LED de actividad hacen como mucho 3 ciclos (WCAG 2.2.2).
- Después de cada edición se ejecuta `npx oxfmt <archivos>`. Antes de cada commit tienen que pasar `npx tsc --noEmit -p .`, `npx oxlint` y `npm test`. Los avisos del hook de typecheck de un solo archivo son falsos positivos.
- Commits locales en español, terminados en `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Sin push.
- Los tests nuevos se añaden a la lista explícita del script `test` de `package.json`.

## Review Focus

1. **Componente claro dentro de `.rack`** (botón primario, campo o tarjeta en el pie, en FinalCTA o en un diagrama): debe seguir leyéndose. Lo fija un test de la Tarea 1: `.rack` redefine todos los tokens de color de `:root`.
2. **Navegador sin scroll-driven animations o con movimiento reducido:** el panel debe verse con todos los conectores puestos y los LED encendidos. Lo fija un test de la Tarea 5: las animaciones del panel y de la cinta solo existen dentro del bloque `no-preference`.
3. **Foco de teclado sobre gris y sobre negro:** el anillo de foco tiene que distinguirse (≥ 3:1) en ambos fondos. Lo fija un test de la Tarea 1 con `--signal`.
4. **Móvil a 390 px:** el panel pasa a 12×2 sin cables, las cintas no desbordan y el h1 no se corta. Se comprueba con capturas a 390 px en la Tarea 5 y en la Tarea 8.
5. **Imagen nueva añadida más adelante sin duotono:** quedaría como un bloque de neón suelto. Lo fija un test de la Tarea 7: todo archivo que importa `next/image` usa `duotone`.

---

### Task 1: Paleta, contraste y capas como datos comprobables

**Files:**

- Create: `src/design/contrast.ts`, `src/design/layers.ts`, `src/design/theme.test.ts`
- Modify: `src/app/globals.css` (bloques `:root`, `.rack` nuevo, `[data-layer]`, `@theme inline`), `package.json` (script `test`)

**Interfaces:**

- Produces: `relativeLuminance(hex: string): number`, `contrastRatio(a: string, b: string): number` y `readCustomProperties(css: string, selector: ":root" | ".rack"): Record<string, string>` en `contrast.ts`. Este último devuelve los valores en crudo del primer bloque de nivel superior con ese selector.
- Produces: `type Layer = "infra" | "redes" | "seguridad" | "datos"`, `const layers: readonly Layer[]` y `layerNames: Record<Layer, string>` (Infraestructura, Redes, Ciberseguridad, Datos e IA) en `layers.ts`, sin imports.
- Produces (CSS): tokens `--background`, `--background-secondary`, `--background-elevated`, `--background-panel`, `--background-raised`, `--foreground`, `--on-foreground`, `--muted`, `--border`, `--border-lit`, `--field-border`, `--signal`, `--spark`, `--tape`, `--rack`, `--rack-2`, `--pair-{blue,orange,green,brown}`, `--pair-{…}-ink`, `--led-link` y `--led-act`; utilidades Tailwind `signal`, `spark`, `tape`, `rack`, `on-foreground`, `layer`, `layer-ink` y `pair-*`; regla `[data-layer=x]` que fija `--layer` y `--layer-ink`.

- [ ] **Step 1: Write the failing test** `src/design/theme.test.ts`. Lee `../app/globals.css` y comprueba:
  - `pins the cabinet palette`: `root["--background"] === "#CDD1CE"`, `--background-panel` `#E2E5E2`, `--foreground` `#121416`, `--muted` `#454B48`, `--tape` `#F7F7F2`, `--rack` `#121416`, los 4 pares vivos, `--led-link` `#3BD16F` y `--led-act` `#F5A623`.
  - `meets text contrast on the cabinet`: `contrastRatio ≥ 4.5` para `--foreground`, `--muted`, `--signal`, `--spark` y los 4 `--pair-*-ink`, cada uno contra `--background` y contra `--background-panel`.
  - `meets contrast inside rack equipment`: con los valores de `rack`, `--foreground`, `--muted`, `--signal` y los 4 `--pair-*-ink` dan ≥ 4.5 contra `--background`; los 4 pares vivos y los 2 LED dan ≥ 3 contra `--rack`.
  - `keeps the focus ring visible`: `contrastRatio(root["--signal"], root["--background"]) ≥ 3` y `contrastRatio(rack["--signal"], rack["--background"]) ≥ 3`.
  - `redefines every color token inside .rack`: cada clave de `--background*`, `--foreground`, `--on-foreground`, `--muted`, `--border`, `--border-lit`, `--field-border`, `--signal`, `--spark` y `--pair-*-ink` presente en `root` está también en `rack`.
  - `gives every layer a data-layer rule`: para cada `layer` de `layers`, el CSS casa con `[data-layer="${layer}"]`.
  - Además, `contrastRatio("#000000", "#FFFFFF")` se redondea a `21`.
- [ ] **Step 2: Run** `node --experimental-strip-types --test src/design/theme.test.ts`. Expected: FAIL (no existe el módulo / faltan tokens).
- [ ] **Step 3: Implement** `contrast.ts` (luminancia WCAG 2.x con sRGB linealizado) y `layers.ts`. En `globals.css`:
  - En `:root`: `--background #CDD1CE`, `--background-secondary #E2E5E2`, `--background-elevated #EAEDEA`, `--background-panel #E2E5E2`, `--background-raised #F0F2F0`, `--foreground #121416`, `--on-foreground #F7F7F2`, `--muted #454B48`, `--border rgba(18,20,22,0.16)`, `--border-lit rgba(18,20,22,0.55)`, `--field-border #7D8480`, `--signal #1F4F93`, `--spark #8A3C0C`, más los tokens fijos de la paleta.
  - Bloque `.rack` en oscuro: `--background #121416`, `--background-secondary/-panel #1E2225`, `--background-elevated #24292C`, `--background-raised #2A2F33`, `--foreground #F7F7F2`, `--on-foreground #121416`, `--muted #9AA29E`, `--border rgba(247,247,242,0.14)`, `--border-lit rgba(247,247,242,0.5)`, `--field-border #6C7470`, `--signal #6FA3EC`, `--spark #F08A45` y las variantes de texto para rack. Además `background-color: var(--background); color: var(--foreground)`.
  - En `@theme inline`: las utilidades nuevas. Por ahora se mantienen `--color-cyan`/`--color-violet` como alias de `--signal`/`--spark`, para no romper clases hasta la Tarea 2.
  - Las reglas `[data-layer]`.
  - El script `test` con `src/design/theme.test.ts`.
- [ ] **Step 4: Run** `npm test`. Expected: PASS (los 33 anteriores y los nuevos).
- [ ] **Step 5: Commit** `git commit -m "Define la paleta del armario y los tokens de equipo con contraste comprobado."`

### Task 2: Tipografía y migración de clases neón

**Files:**

- Create: `src/design/legacy-theme.test.ts`
- Modify: `src/app/layout.tsx`, `src/app/globals.css`, todos los `.tsx` con clases `cyan`/`violet` (~325 usos) y `src/components/graphics/SectionFrame.tsx`, `package.json`

**Interfaces:**

- Consumes: los tokens y utilidades de la Tarea 1.
- Produces: variables de fuente `--font-archivo` y `--font-martian`; `--font-sans` y `--font-display` → Archivo; `--font-mono` → Martian Mono; `SectionFrame` con `tone?: "cabinet" | "panel"` (por defecto `"cabinet"`).

- [ ] **Step 1: Write the failing test** `legacy-theme.test.ts`. Recorre recursivamente `src/` (`.ts`, `.tsx` y `.css`, sin `*.test.ts`) y, en `drops the neon class names and Geist`, comprueba que la lista de archivos que casan con `/\bcyan\b|\bviolet\b|\bGeist\b|section-veil/` es `[]`. El mensaje del assert enumera los archivos.
- [ ] **Step 2: Run** `node --experimental-strip-types --test src/design/legacy-theme.test.ts`. Expected: FAIL con la lista de archivos.
- [ ] **Step 3: Implement.**
  - `layout.tsx`: `Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo" })` y `Martian_Mono({ subsets: ["latin"], axes: ["wdth"], variable: "--font-martian" })`; se quita Geist.
  - `@theme`: `--font-sans: var(--font-archivo)` y `--font-mono: var(--font-martian)`.
  - `.display-hero`/`.display-section`: `font-variation-settings: "wdth" 72` y `font-weight: 760`, con la misma escala `clamp` de hoy.
  - `.tech-label`: color `var(--muted)`, `font-variation-settings: "wdth" 87.5`.
  - Renombrar clases: `cyan-dim` → `signal-dim` y `-cyan` → `-signal`; `violet-dim` → `spark-dim` y `-violet` → `-spark`.
  - Tonos de `SectionFrame`: los antiguos `"cyan"`/`"violet"` pasan a `"panel"` y `"neutral"` a `"cabinet"`. `.section-veil-*` se sustituye por `bg-background-secondary` en `panel`.
  - Quitar los alias temporales de la Tarea 1.
  - Añadir el test al script.
- [ ] **Step 4: Run** `npm test && npx tsc --noEmit -p .`. Expected: PASS.
- [ ] **Step 5: Commit** `git commit -m "Cambia a Archivo y Martian Mono y migra las clases neón a tokens semánticos."`

### Task 3: Colores fijos a tokens, equipos negros, logo y metadatos

**Files:**

- Modify: los 31 archivos de `grep -rlE "#[0-9a-fA-F]{6}\b|rgba\(" src --include=*.tsx --include=*.ts`, `src/app/globals.css` (reglas antiguas de diagramas, `vd-*` y `dossier`), `src/app/icon.svg`, `src/app/opengraph-image.tsx`, `src/lib/gone-html.ts`, `src/components/graphics/system-diagrams.tsx` (`DiagramFigure`), `src/components/ui/GlowBorder.tsx`, `src/components/layout/Footer.tsx`
- Test: `src/design/legacy-theme.test.ts`

**Interfaces:**

- Consumes: `.rack` y las utilidades `fill-*`/`stroke-*` de los tokens.
- Produces: `DiagramFigure`, `TechPanel` y `Footer` llevan la clase `rack`; marca del logo con 4 cuadrados: arriba a la izquierda relleno `#2C64B0`, arriba a la derecha contorno `#2C64B0`, abajo a la izquierda contorno `#E2702B`, abajo a la derecha relleno `#E2702B`.

- [ ] **Step 1: Write the failing test** en `legacy-theme.test.ts`: `drops the neon hex values`. Ningún archivo casa con `/#00f0ff|#bf00ff|#62f6ff|#031014|#030712|#050914|#080d18|#0b1120|#94a3b8|#f8fafc|#64748b|rgba\(\s*(0,\s*240,\s*255|191,\s*0,\s*255)/i`.
- [ ] **Step 2: Run** el test. Expected: FAIL con la lista de archivos.
- [ ] **Step 3: Implement.**
  - En SVG, los colores pasan a `fill-*`/`stroke-*` de Tailwind o a `currentColor` con una clase de color en el padre. No se usa `var()` dentro de atributos de presentación.
  - `DiagramFigure` y `TechPanel` pasan a chasis `rack`, con cabecera de cinta y 4 tornillos (círculos de 3 px en `var(--border-lit)`) en las esquinas.
  - `GlowBorder`: superficie `bg-background-panel`, borde `var(--border)` y los mismos 4 tornillos.
  - `Footer`: clase `rack`.
  - `icon.svg`: fondo `#121416` y la marca nueva. `opengraph-image.tsx`: fondo `#CDD1CE`, texto `#121416` y marca nueva. `gone-html.ts`: tokens del armario.
  - `body::before`: perforado de armario, `radial-gradient(circle, rgba(18,20,22,0.07) 1px, transparent 1.4px) 0 0 / 14px 14px`, con la misma máscara.
  - `body::after`: grano a opacidad `0.035` con `mix-blend-mode: multiply`.
- [ ] **Step 4: Run** `npm test && npx tsc --noEmit -p . && npx oxlint`. Expected: PASS. Captura de `/`, `/servicios` y `/ia-por-sector/clinicas-dentales` a 1440 con `look.mjs`: los diagramas aparecen en equipos negros y no queda texto ilegible.
- [ ] **Step 5: Commit** `git commit -m "Lleva los colores fijos a tokens y monta los diagramas en equipos negros."`

### Task 4: Componentes del oficio — botón, cinta, toma, campo

**Files:**

- Create: `src/components/ui/Jack.tsx`
- Modify: `src/components/ui/CyberButton.tsx`, `src/components/ui/SectionHeading.tsx` (`Eyebrow`), `src/components/ui/FAQItem.tsx`, `src/app/globals.css` (`.btn*`, `.label-tape`, `.label-print`, `.jack`, `.plug`, `.card-link`, `.field`), `src/components/home/Capabilities.tsx`, `src/components/pages/PageChrome.tsx` (`RelatedSystems`), `src/app/contacto/page.tsx`, `src/components/layout/Navbar.tsx`

**Interfaces:**

- Produces: `Jack({ className?: string })`, que renderiza `<span class="jack" aria-hidden><span class="plug"/></span>`.
- Produces: `Eyebrow` con el mismo contrato de props, que ahora renderiza `<p class="label-tape label-print">`.
- Produces: `CyberButton` con las mismas props y variantes; la primaria usa `bg-foreground text-on-foreground`.

- [ ] **Step 1: Implement** las clases de `globals.css`:
  - `.label-tape`: fondo `var(--foreground)`, texto `var(--on-foreground)`, Martian Mono a 0.66rem, mayúsculas, tracking 0.14em, padding `0.3rem 0.55rem`, `inline-flex`.
  - `.label-print`, dentro de `no-preference` + `@supports`: `clip-path: inset(0 100% 0 0)` → `inset(0 0 0 0)` con `steps(16, end)`, `animation-timeline: view()`, rango `cover 0%`–`cover 22%`. Variante `.boot.label-print` por tiempo, 600 ms.
  - `.jack`: hueco de 0.9rem con borde `var(--foreground)`. Su LED (`::after`, 0.3rem) se apaga con `var(--border-lit)` y se enciende con `var(--led-link)` cuando `.card-link:hover`/`:focus-visible`.
  - `.plug`: `translate: -0.6rem 0` y `opacity: 0` → `0 0` y `1` al apuntar, en 0.3 s con `var(--ease-out)`. Sin movimiento, solo cambia la opacidad.
  - `.btn-primary`: sin brillo; un LED a la izquierda que se enciende al apuntar.
  - `.field`: borde `var(--field-border)` y foco `var(--signal)`.
- [ ] **Step 2: Implement** los componentes:
  - Sustituir `port port-idle` por `<Jack/>` en Capabilities, RelatedSystems y los canales de contacto.
  - Navbar: fondo `bg-background/90`, marca nueva y menús desplegables en `bg-background-panel`.
  - FAQItem: caja del «+» con borde `var(--foreground)`.
- [ ] **Step 3: Verify** con `npm test && npx tsc --noEmit -p .`. Además, capturas de `/` (sección de capacidades) y `/contacto` a 1440 y 390, una con el cursor sobre una tarjeta (`page.hover`): la toma se enciende y el conector entra; la cinta se imprime.
- [ ] **Step 4: Commit** `git commit -m "Rehace botones, rótulos, tomas y campos con el lenguaje del armario."`

### Task 5: Firma — panel de parcheo en la portada

**Files:**

- Create: `src/data/patch-panel.ts`, `src/data/patch-panel.test.ts`, `src/components/home/PatchPanel.tsx`
- Modify: `src/components/home/Hero.tsx`, `src/app/globals.css` (`.pp-*`), `package.json`
- Delete: `src/components/home/IsoCore.tsx`

**Interfaces:**

- Consumes: `Layer`, `layers` y `layerNames` (Tarea 1); `Jack`-like styling (Tarea 4).
- Produces: `type PatchPort = { n: number; label?: string; layer?: Layer; href?: string }`, `patchPorts: PatchPort[]` (24) y `portX(n: number, cols: 12 | 24): number`, que da el centro del puerto en un viewBox de 1200 de ancho. `patch-panel.ts` solo usa `import type`.
- Produces: `PatchPanel()`, componente de servidor sin JS de cliente.

- [ ] **Step 1: Write the failing test** `patch-panel.test.ts`:
  - `numbers 24 ports in order`: los `n` son 1..24.
  - `patches only real service pages`: para cada puerto con `href`, existe `src/app${href}/page.tsx`.
  - `patches every layer`: el conjunto de `layer` de los puertos con cable es igual a `layers`.
  - `keeps tape labels short`: cada `label` cumple `/^[A-Z]{2,4}$/`.
  - `places cable ends under their port`: `portX(1,24) === 25`, `portX(24,24) === 1175`, `portX(13,12) === 50`, `portX(12,12) === 1150`.
  - En el mismo archivo, `opts patch-panel motion in`: en `globals.css`, toda declaración `animation` de un selector que contenga `.pp-` o `.label-print` aparece solo dentro de un bloque `@media (prefers-reduced-motion: no-preference)`. El test extrae esos bloques contando llaves y comprueba que fuera no queda ninguna `animation` en selectores `.pp-`.
- [ ] **Step 2: Run** `node --experimental-strip-types --test src/data/patch-panel.test.ts`. Expected: FAIL.
- [ ] **Step 3: Implement** `patch-panel.ts`. Puertos con cable:

  | Puerto | Etiqueta | Capa      | Destino                    |
  | ------ | -------- | --------- | -------------------------- |
  | 1      | SRV      | infra     | `/infraestructura-ti`      |
  | 2      | NAS      | infra     | `/infraestructura-ti`      |
  | 3      | BKP      | infra     | `/infraestructura-ti`      |
  | 7      | SW       | redes     | `/redes-wifi-tpv`          |
  | 8      | WIFI     | redes     | `/redes-wifi-tpv`          |
  | 9      | TPV      | redes     | `/redes-wifi-tpv`          |
  | 13     | FW       | seguridad | `/ciberseguridad`          |
  | 14     | VPN      | seguridad | `/ciberseguridad`          |
  | 15     | MFA      | seguridad | `/ciberseguridad`          |
  | 19     | RAG      | datos     | `/inteligencia-artificial` |
  | 20     | IA       | datos     | `/inteligencia-artificial` |
  | 21     | ERP      | datos     | `/inteligencia-artificial` |

  El resto son puertos libres. Añadir el test al script.

- [ ] **Step 4: Implement** `PatchPanel.tsx` como `<figure class="rack pp">`:
  - Orejas con dos tornillos por lado.
  - Rejilla HTML `<ol>` de 24 `<li>`: `grid-cols-12` en móvil (2 filas) y `lg:grid-cols-24` (1 fila).
  - Cada puerto lleva número en Martian Mono, hueco y LED. Los que tienen cable añaden `Link` con `aria-label="{label} · {layerNames[layer]}"`, cinta `label-tape` con la etiqueta, conector (`.pp-plug`) con `data-layer` y `--d` = orden de conexión 0..11.
  - Solo en `lg`: SVG `viewBox="0 0 1200 140"` con `preserveAspectRatio="none"`, una ruta por cable con `vector-effect="non-scaling-stroke"`, `pathLength=100` y trazo `var(--layer)`. Cada ruta es una Bézier cúbica desde `(portX(n,24), 0)` hasta el haz `(560 + i*7, 140)`.
  - Leyenda bajo el panel con los 4 pares y `layerNames`.

  CSS, dentro de `no-preference`:
  - `.pp-plug`: de `translate: 0 1.1rem` y `opacity: 0` a `0 0`, 420 ms con `var(--ease-out)`, retardo `calc(500ms + var(--d)*110ms)`.
  - LED de enlace `.pp-led`: de `var(--border-lit)` a `var(--led-link)` con `steps(1,end)`, 90 ms después del conector.
  - LED de actividad `.pp-act`: `var(--led-act)`, 3 iteraciones de 0.5 s y después apagado.
  - Cables: la clase `boot-draw` existente con el mismo `--d`.

  Por defecto, todo conectado y encendido.

- [ ] **Step 5: Implement** `Hero.tsx`:
  - Fondo armario; cabecera en `lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] items-end`: h1 `display-hero` a la izquierda; entradilla, CTAs y «Hablar con un técnico» a la derecha.
  - Debajo, `PatchPanel` a todo el ancho de `max-w-7xl`.
  - Los textos no cambian. Se borra `IsoCore.tsx`.
- [ ] **Step 6: Run** `npm test && npx tsc --noEmit -p .`. Expected: PASS. Capturas de `/` con `look.mjs`:
  - 1440: cuadro 1 con pocos conectores, cuadro 2 todo conectado; todo cabe en 900 px de alto.
  - 390: 12×2 sin cables y sin desbordes.
  - Movimiento reducido (`compare.mjs`): todo conectado.
- [ ] **Step 7: Commit** `git commit -m "Pone en la portada un panel de parcheo que se conecta al cargar."`

### Task 6: Cable que recorre la portada y tomas de sección

**Files:**

- Create: `src/components/layout/PageCable.tsx`
- Modify: `src/app/page.tsx`, `src/components/graphics/SectionFrame.tsx`, `src/app/globals.css`

**Interfaces:**

- Consumes: `SectionFrame`.
- Produces: `PageCable({ children: React.ReactNode })`, que envuelve las secciones posteriores al hero en `<div class="has-page-cable relative">` y pinta `<span class="page-cable" aria-hidden>`. `SectionFrame` añade `<span class="section-jack" aria-hidden>`, visible solo dentro de `.has-page-cable`.

- [ ] **Step 1: Implement.**
  - `.page-cable` y `.section-jack` solo existen en `@media (min-width: 1400px)`, en `left: calc(50% - 640px - 2.25rem)`.
  - Cable: 3 px, color `var(--pair-orange)` con borde `var(--rack)` de 1 px.
  - Tras `no-preference` + `@supports`: `scale: 1 0 → 1 1` (`transform-origin: top`) sobre la `view-timeline` `--cable` del envoltorio, `animation-range: entry 100% exit 0%`.
  - `.section-jack`: toma de 0.9rem en el borde superior de cada sección; su LED se enciende con `port-on` ligado a `view()`, rango `cover 0%`–`cover 20%`.
  - Excepción `[data-motion="paused"]` como el resto de clases ligadas al scroll.
  - Sin soporte: cable completo y tomas encendidas.
- [ ] **Step 2: Verify** con `npm test && npx tsc --noEmit -p .` y capturas de `/` a 1440 (sin cable) y a 1600 (con cable que crece al bajar), y con movimiento reducido a 1600 (cable completo).
- [ ] **Step 3: Commit** `git commit -m "Añade el latiguillo que baja por la portada conectando secciones."`

### Task 7: Ilustraciones en duotono

**Files:**

- Modify: `src/app/globals.css` (`.duotone`), `src/app/ia-por-sector/page.tsx`, `src/components/coverage/MunicipalityFigure.tsx`, `src/components/coverage/MunicipalityDossier.tsx`, `src/components/home/SectorPreview.tsx`, `src/components/ia-sector/SectorBlueprintMedia.tsx`, `src/components/graphics/CoverageMap.tsx`
- Test: `src/design/legacy-theme.test.ts`

**Interfaces:**

- Produces: la clase `.duotone` en el contenedor de la imagen más `data-layer`. Las imágenes de IA por sector usan `datos`; las de municipios y mapas, `infra`.

- [ ] **Step 1: Write the failing test** `illustrations use duotone`: cada archivo de `src/` que contiene `from "next/image"` contiene también `duotone`.
- [ ] **Step 2: Run** el test. Expected: FAIL con los 6 archivos.
- [ ] **Step 3: Implement.**
  - `.duotone`: `background-color: color-mix(in oklab, var(--layer, var(--pair-blue)) 32%, #F7F7F2)`, `isolation: isolate`.
  - `.duotone img`: `filter: grayscale(1) contrast(1.15)`, `mix-blend-mode: multiply`.
  - En `SectorPreview`, la imagen de fondo conserva su opacidad, aplicada al contenedor duotono.
- [ ] **Step 4: Run** `npm test`. Expected: PASS. Capturas de `/ia-por-sector` y `/servicios-informaticos/vera`: imágenes en negro con trazos teñidos y el texto de las ilustraciones legible.
- [ ] **Step 5: Commit** `git commit -m "Muestra las ilustraciones en duotono con el color de su capa."`

### Task 8: Pila de capas, transición tipo bandeja y repaso final

**Files:**

- Modify: `src/components/graphics/system-diagrams.tsx` (`SystemStack`), `src/app/globals.css` (`vt-*`, `.stack-*`)

**Interfaces:**

- Consumes: `data-layer` y `--led-link`.

- [ ] **Step 1: Implement.**
  - `SystemStack`: cada unidad con `data-layer`. Hardware, almacenamiento → `infra`; red → `redes`; identidad, seguridad → `seguridad`; datos, IA, automatización → `datos`. El LED de cada unidad se enciende en `var(--layer)`.
  - Transición entre páginas: `.page-out`, 180 ms, de `translate 0 0`/opacidad 1 a `translate 0 0.5rem`/0. `.page-in`, 420 ms con 80 ms de retardo, de `translate 0 -0.75rem`/0 a `0 0`/1. Todo con `var(--ease-out)` y dentro de `no-preference`.
- [ ] **Step 2: Verify everything.**
  - `npm run format:check`, `npx oxlint`, `npx tsc --noEmit -p .`, `npm test` y `npx next build`.
  - `npx next start -p 3123` + `compare.mjs`: 8 páginas sin errores de consola; el dossier de Vera con ≤ 1 elemento oculto.
  - `vt.mjs`: una transición registrada.
  - Capturas a 1440 y 390 de `/`, `/servicios`, `/mantenimiento-informatico`, `/ia-por-sector/clinicas-dentales`, `/servicios-informaticos/vera`, `/contacto` e `/inteligencia-artificial`.
  - Parar los servidores por PID de puerto.
- [ ] **Step 3: Commit** `git commit -m "Enciende la pila por capas y da a la transición de página un movimiento de bandeja."`
