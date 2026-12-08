import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { contrastRatio, readCustomProperties } from "./contrast.ts";
import { layerPastel, layers } from "./layers.ts";
import { nocheColors } from "./noche-colors.ts";

const src = join(dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(join(src, "app/globals.css"), "utf8");
const root = readCustomProperties(css, ":root");
const noche = readCustomProperties(css, ".noche");

const pastels = ["--calima", "--vidrio", "--amatista", "--salina"] as const;
const inks = pastels.map((pastel) => `${pastel}-ink`);

function assertContrast(
  tokens: Record<string, string>,
  fg: string,
  bg: string,
  min: number,
) {
  const ratio = contrastRatio(tokens[fg], tokens[bg]);
  assert.ok(
    ratio >= min,
    `${fg} (${tokens[fg]}) sobre ${bg} (${tokens[bg]}): ${ratio.toFixed(2)} < ${min}`,
  );
}

describe("paleta de la carta del Levante", () => {
  it("computes WCAG contrast", () => {
    assert.equal(Math.round(contrastRatio("#000000", "#FFFFFF")), 21);
  });

  it("pins the porcelain and pastel palette", () => {
    assert.equal(root["--background"]?.toUpperCase(), "#F4F5F8");
    assert.equal(root["--background-panel"]?.toUpperCase(), "#FFFFFF");
    assert.equal(root["--foreground"]?.toUpperCase(), "#141925");
    assert.equal(root["--muted"]?.toUpperCase(), "#4A5164");
    assert.equal(root["--calima"]?.toUpperCase(), "#C9D7F6");
    assert.equal(root["--vidrio"]?.toUpperCase(), "#BFE7D7");
    assert.equal(root["--amatista"]?.toUpperCase(), "#DDD1F6");
    assert.equal(root["--salina"]?.toUpperCase(), "#F6CDD6");
    assert.equal(root["--noche"]?.toUpperCase(), "#11141E");
  });

  it("meets text contrast on porcelain and white", () => {
    for (const fg of [
      "--foreground",
      "--muted",
      "--signal",
      "--spark",
      "--fault",
      ...inks,
    ]) {
      assertContrast(root, fg, "--background", 4.5);
      assertContrast(root, fg, "--background-panel", 4.5);
      assertContrast(root, fg, "--background-secondary", 4.5);
    }
  });

  it("keeps text readable on every pastel plate", () => {
    pastels.forEach((pastel, index) => {
      for (const fg of ["--foreground", "--muted", "--signal", inks[index]]) {
        assertContrast(root, fg, pastel, 4.5);
      }
    });
  });

  it("meets contrast on night plates", () => {
    for (const fg of [
      "--foreground",
      "--muted",
      "--signal",
      "--spark",
      "--fault",
      ...inks,
    ]) {
      assertContrast(noche, fg, "--background", 4.5);
      assertContrast(noche, fg, "--background-panel", 4.5);
    }
    for (const pastel of pastels) {
      assertContrast(root, pastel, "--noche", 3);
    }
  });

  it("keeps the focus ring visible", () => {
    assertContrast(root, "--signal", "--background", 3);
    assertContrast(noche, "--signal", "--background", 3);
  });

  it("never defines a token in terms of itself", () => {
    for (const [block, tokens] of [
      [":root", root],
      [".noche", noche],
    ] as const) {
      for (const [name, value] of Object.entries(tokens)) {
        assert.ok(
          !value.includes(`var(${name})`),
          `${block} ${name} refers to itself: ${value}`,
        );
      }
    }
  });

  it("redefines every text and surface token inside .noche", () => {
    const colorTokens = Object.keys(root).filter(
      (key) =>
        key.startsWith("--background") ||
        [
          "--foreground",
          "--on-foreground",
          "--muted",
          "--border",
          "--border-lit",
          "--field-border",
          "--signal",
          "--spark",
          "--fault",
          ...inks,
        ].includes(key),
    );
    assert.ok(colorTokens.length >= 14, "faltan tokens en :root");
    const missing = colorTokens.filter((key) => !(key in noche));
    assert.deepEqual(missing, []);
  });

  it("gives every layer its pastel", () => {
    for (const layer of layers) {
      const rule = css.match(
        new RegExp(`\\[data-layer="${layer}"\\]\\s*\\{([^}]*)\\}`),
      )?.[1];
      assert.ok(rule, `falta [data-layer="${layer}"]`);
      assert.match(
        rule,
        new RegExp(`--layer:\\s*var\\(--${layerPastel[layer]}\\)`),
      );
      assert.match(
        rule,
        new RegExp(`--layer-ink:\\s*var\\(--${layerPastel[layer]}-ink\\)`),
      );
    }
  });

  it("keeps the night colour constants in step with .noche", () => {
    for (const [key, token] of [
      ["background", "--background"],
      ["panel", "--background-panel"],
      ["foreground", "--foreground"],
      ["muted", "--muted"],
      ["signal", "--signal"],
      ["spark", "--spark"],
    ] as const) {
      assert.equal(
        nocheColors[key].toUpperCase(),
        noche[token]?.toUpperCase(),
        key,
      );
    }
  });
});
