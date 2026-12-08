# Identidad «Cuadro de comunicaciones» — diseño

Fecha: 2026-12-08 · Estado: pendiente de aprobación

## Intención

La web actual (neón cian/violeta sobre casi negro, Geist, etiquetas mono en
mayúsculas) se lee como estética «tech» generada por IA. Se busca una identidad
propia, creativa y profesional que salga del mundo real del oficio: el armario
de comunicaciones que La Oveja IT monta y mantiene en las empresas del Levante
Almeriense.

- **Objetivo:** que la web parezca hecha por un técnico con criterio, no por
  una plantilla; animaciones con significado; tipografía y color con carácter.
- **No objetivos:** cambiar textos, estructura de páginas, SEO ni rutas.
- **Anti‑objetivos:** que acabe pareciendo otra plantilla (crema + serif,
  negro + un acento ácido, o periódico de filetes finos); que pierda contraste
  o accesibilidad; animaciones decorativas sin significado.

## Concepto

La página es el **armario** (gris claro de chapa). Dentro hay **equipos**
negros (paneles, diagramas, figuras) y **etiquetas de rotuladora**. El color no
decora: sigue el **código T568B** de los latiguillos y cada par identifica una
capa de servicio.

## Tokens

| Papel         | Nombre             | Hex                         | Uso                                      |
| ------------- | ------------------ | --------------------------- | ---------------------------------------- |
| Fondo         | Armario (RAL 7035) | `#CDD1CE`                   | fondo general                            |
| Superficie    | Chapa clara        | `#E2E5E2`                   | tarjetas y bandas alternas               |
| Equipo        | Negro rack         | `#121416`                   | hero, diagramas, figuras, pie            |
| Tinta         | Tinta              | `#121416`                   | texto principal                          |
| Tinta suave   | Grafito            | `#454B48`                   | texto secundario (≥ 4,5:1 sobre armario) |
| Cinta         | Etiqueta           | `#F7F7F2`                   | cinta de rotuladora, texto sobre negro   |
| Par azul      | Infraestructura    | `#2C64B0` / texto `#1F4F93` |                                          |
| Par naranja   | Redes              | `#E2702B` / texto `#9A4510` |                                          |
| Par verde     | Ciberseguridad     | `#2E9455` / texto `#1D6B3B` |                                          |
| Par marrón    | Datos e IA         | `#8A5A38` / texto `#6A4429` |                                          |
| LED enlace    | —                  | `#3BD16F`                   | solo sobre negro                         |
| LED actividad | —                  | `#F5A623`                   | solo sobre negro                         |

Los tonos vivos de los pares se usan sobre negro rack; sobre el gris se usan
sus variantes oscuras («texto») para cumplir contraste.

## Tipografía

- **Archivo** variable (ejes `wdth` 62–125 y `wght`): titulares condensados y
  pesados (≈ `wdth 72`, `wght 760`) en caja normal; cuerpo a ancho normal 400.
- **Martian Mono** variable: etiquetas, números de puerto, leyendas técnicas.
- Se retira Geist.

## Firma

**Panel de parcheo en la portada.** Un panel negro de 24 puertos numerados con
etiquetas de rotuladora (SRV, NAS, WIFI, TPV, CAM, IA…). Al cargar, los
latiguillos de cada color entran uno a uno, el conector encaja y su LED de
enlace se enciende. Un latiguillo sale del panel y baja por el margen de la
página, conectando secciones a medida que se hace scroll (solo escritorio).

## Movimiento

1. Arranque del panel (al cargar).
2. **Impresión de etiqueta**: rótulos y titulares de sección aparecen como cinta
   saliendo de la rotuladora (recorte de izquierda a derecha, por pasos).
3. Cable que recorre la página ligado al scroll.
4. Tarjetas: al apuntarlas, su puerto se ilumina y entra el conector.
5. Pila de capas como unidades de rack con LED del color de su par.
6. Transición entre páginas: se mantiene, con salida/entrada tipo bandeja.

Todo con `prefers-reduced-motion`: sin movimiento se ve el estado final. Las
animaciones de scroll son mejora progresiva, como ahora.

## Imágenes y logo

- Las 49 ilustraciones neón se muestran en **duotono** (negro rack + color del
  par de su sector) solo con CSS; los archivos no cambian.
- Logo: mismos 4 cuadrados; pasan a negro rack + par azul/naranja. Se
  actualizan `icon.svg`, la imagen Open Graph y la marca del menú.

## Alcance

- `globals.css`: tokens nuevos, componentes (botón, tarjeta, etiqueta, campo),
  animaciones.
- ~31 archivos con colores fijos (sobre todo diagramas SVG) pasan a tokens.
- Clases `cyan`/`violet` (≈ 325 usos) migran a nombres semánticos.
- Portada: nuevo hero con el panel de parcheo.

## Enfoques considerados

- **Cuadro de comunicaciones** (elegido por el usuario): oficio real, color con
  significado, tema claro.
- Rebaño: memorable pero más emocional y menos sobrio.
- Mar de plástico: muy local, pero se asocia a agricultura antes que a
  informática.

## Decisiones del constructor

- Tonos exactos de contraste, tamaños de la escala tipográfica y tiempos.
- Qué etiquetas lleva cada puerto del panel (siempre servicios reales del
  sitio).
