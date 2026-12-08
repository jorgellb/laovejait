/**
 * Colores de `.noche` como literales, para SVG que siempre se pintan sobre una
 * lámina de noche y usan atributos de presentación (sin `var()`). Un test
 * comprueba que coinciden con el bloque `.noche` de globals.css.
 */
export const nocheColors = {
  background: "#11141E",
  panel: "#191D2B",
  foreground: "#EEF0F7",
  muted: "#A4AABD",
  signal: "#A9B8FF",
  spark: "#FF9DB7",
} as const;
