import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { atRuleBlocks, cssRules, stripComments } from "../design/css-blocks.ts";
import { layers } from "../design/layers.ts";
import { patchPorts, portX } from "./patch-panel.ts";

const src = join(dirname(fileURLToPath(import.meta.url)), "..");
const patched = patchPorts.filter((port) => port.href);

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
    const css = stripComments(
      readFileSync(join(src, "app/globals.css"), "utf8"),
    );
    const { blocks, outside } = atRuleBlocks(
      css,
      /@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{/g,
    );
    const inside = blocks.map((block) => block.body).join("\n");
    const motion = (selector: string) =>
      [".pp-", ".label-print", ".page-cable", ".section-jack"].some((name) =>
        selector.includes(name),
      );

    for (const rule of cssRules(outside)) {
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
        cssRules(inside).some(
          (rule) => rule.selector.includes(needed) && animates.test(rule.body),
        ),
        `falta la animación de ${needed}`,
      );
    }
  });
});
