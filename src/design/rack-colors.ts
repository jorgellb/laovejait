/**
 * Colores de `.rack` como literales, para SVG que siempre se pintan dentro de
 * un equipo negro y usan atributos de presentación (sin `var()`). Un test
 * comprueba que coinciden con el bloque `.rack` de globals.css.
 */
export const rackColors = {
  background: "#121416",
  panel: "#1E2225",
  foreground: "#F7F7F2",
  muted: "#9AA29E",
  signal: "#6FA3EC",
  spark: "#F08A45",
} as const;
