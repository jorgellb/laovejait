import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { layers } from "../design/layers.ts";
import { patchPorts, portX } from "./patch-panel.ts";

const src = join(dirname(fileURLToPath(import.meta.url)), "..");
const patched = patchPorts.filter((port) => port.href);

/** Every `@media (prefers-reduced-motion: no-preference) { … }` block, cut
 * out by counting braces, and the stylesheet that is left without them. */
function splitMotionBlocks(css: string): { inside: string; outside: string } {
  const opener = /@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{/g;
  let inside = "";
  let outside = "";
  let cursor = 0;
  for (const match of css.matchAll(opener)) {
    if (match.index < cursor) continue;
    outside += css.slice(cursor, match.index);
    let depth = 1;
    let i = match.index + match[0].length;
    while (depth > 0 && i < css.length) {
      if (css[i] === "{") depth++;
      if (css[i] === "}") depth--;
      i++;
    }
    inside += css.slice(match.index, i);
    cursor = i;
  }
  outside += css.slice(cursor);
  return { inside, outside };
}

/** Innermost rules (`selector { declarations }`) of a piece of CSS. */
function rules(css: string): { selector: string; body: string }[] {
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((match) => ({
    selector: match[1].trim(),
    body: match[2],
  }));
}

const animates = /(^|[;\s])animation(-name)?\s*:/;

describe("panel de parcheo", () => {
  it("numbers 24 ports in order", () => {
    assert.deepEqual(
      patchPorts.map((port) => port.n),
      Array.from({ length: 24 }, (_, index) => index + 1),
    );
  });

  it("patches only real service pages", () => {
    for (const port of patched) {
      assert.ok(
        existsSync(join(src, "app", port.href ?? "", "page.tsx")),
        `puerto ${port.n}: ${port.href} no es una página`,
      );
    }
  });

  it("patches every layer", () => {
    assert.deepEqual(
      new Set(patched.map((port) => port.layer)),
      new Set(layers),
    );
  });

  it("keeps tape labels short", () => {
    for (const port of patchPorts) {
      if (port.label === undefined) continue;
      assert.match(port.label, /^[A-Z]{2,4}$/, `puerto ${port.n}`);
    }
  });

  it("places cable ends under their port", () => {
    assert.equal(portX(1, 24), 25);
    assert.equal(portX(24, 24), 1175);
    assert.equal(portX(13, 12), 50);
    assert.equal(portX(12, 12), 1150);
  });

  it("opts patch-panel and page-cable motion in", () => {
    const css = readFileSync(join(src, "app/globals.css"), "utf8").replace(
      /\/\*[\s\S]*?\*\//g,
      "",
    );
    const { inside, outside } = splitMotionBlocks(css);
    const motion = (selector: string) =>
      [".pp-", ".label-print", ".page-cable", ".section-jack"].some((name) =>
        selector.includes(name),
      );

    for (const rule of rules(outside)) {
      assert.ok(
        !(motion(rule.selector) && animates.test(rule.body)),
        `«${rule.selector}» anima fuera de prefers-reduced-motion: no-preference`,
      );
    }
    for (const needed of [
      ".pp-plug",
      ".pp-led",
      ".pp-act",
      ".label-print",
      ".page-cable",
      ".section-jack-led",
    ]) {
      assert.ok(
        rules(inside).some(
          (rule) => rule.selector.includes(needed) && animates.test(rule.body),
        ),
        `falta la animación de ${needed}`,
      );
    }
  });
});
