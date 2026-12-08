import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { contrastRatio, readCustomProperties } from "./contrast.ts";
import { layers } from "./layers.ts";
import { rackColors } from "./rack-colors.ts";

const src = join(dirname(fileURLToPath(import.meta.url)), "..");
const css = readFileSync(join(src, "app/globals.css"), "utf8");
const root = readCustomProperties(css, ":root");
const rack = readCustomProperties(css, ".rack");

const pairs = ["blue", "orange", "green", "brown"] as const;
const inkPairs = pairs.map((pair) => `--pair-${pair}-ink`);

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

describe("paleta del armario", () => {
  it("computes WCAG contrast", () => {
    assert.equal(Math.round(contrastRatio("#000000", "#FFFFFF")), 21);
  });

  it("pins the cabinet palette", () => {
    assert.equal(root["--background"]?.toUpperCase(), "#CDD1CE");
    assert.equal(root["--background-panel"]?.toUpperCase(), "#E2E5E2");
    assert.equal(root["--foreground"]?.toUpperCase(), "#121416");
    assert.equal(root["--muted"]?.toUpperCase(), "#454B48");
    assert.equal(root["--tape"]?.toUpperCase(), "#F7F7F2");
    assert.equal(root["--rack"]?.toUpperCase(), "#121416");
    assert.equal(root["--pair-blue"]?.toUpperCase(), "#2C64B0");
    assert.equal(root["--pair-orange"]?.toUpperCase(), "#E2702B");
    assert.equal(root["--pair-green"]?.toUpperCase(), "#2E9455");
    assert.equal(root["--pair-brown"]?.toUpperCase(), "#8A5A38");
    assert.equal(root["--led-link"]?.toUpperCase(), "#3BD16F");
    assert.equal(root["--led-act"]?.toUpperCase(), "#F5A623");
  });

  it("meets text contrast on the cabinet", () => {
    for (const fg of [
      "--foreground",
      "--muted",
      "--signal",
      "--spark",
      "--fault",
      ...inkPairs,
    ]) {
      assertContrast(root, fg, "--background", 4.5);
      assertContrast(root, fg, "--background-panel", 4.5);
    }
  });

  it("meets contrast inside rack equipment", () => {
    for (const fg of [
      "--foreground",
      "--muted",
      "--signal",
      "--fault",
      ...inkPairs,
    ]) {
      assertContrast(rack, fg, "--background", 4.5);
    }
    for (const fg of [
      ...pairs.map((pair) => `--pair-${pair}`),
      "--led-link",
      "--led-act",
    ]) {
      assertContrast(root, fg, "--rack", 3);
    }
  });

  it("keeps the focus ring visible", () => {
    assertContrast(root, "--signal", "--background", 3);
    assertContrast(rack, "--signal", "--background", 3);
  });

  it("never defines a token in terms of itself", () => {
    for (const [block, tokens] of [
      [":root", root],
      [".rack", rack],
    ] as const) {
      for (const [name, value] of Object.entries(tokens)) {
        assert.ok(
          !value.includes(`var(${name})`),
          `${block} ${name} refers to itself: ${value}`,
        );
      }
    }
  });

  it("redefines every color token inside .rack", () => {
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
          ...inkPairs,
        ].includes(key),
    );
    assert.ok(colorTokens.length >= 10, "faltan tokens en :root");
    const missing = colorTokens.filter((key) => !(key in rack));
    assert.deepEqual(missing, []);
  });

  it("gives every layer a data-layer rule", () => {
    for (const layer of layers) {
      assert.match(css, new RegExp(`\\[data-layer="${layer}"\\]`));
    }
  });

  it("keeps the rack colour constants in step with .rack", () => {
    assert.equal(
      rackColors.background.toUpperCase(),
      rack["--background"].toUpperCase(),
    );
    assert.equal(
      rackColors.panel.toUpperCase(),
      rack["--background-panel"].toUpperCase(),
    );
    assert.equal(
      rackColors.foreground.toUpperCase(),
      rack["--foreground"].toUpperCase(),
    );
    assert.equal(rackColors.muted.toUpperCase(), rack["--muted"].toUpperCase());
    assert.equal(
      rackColors.signal.toUpperCase(),
      rack["--signal"].toUpperCase(),
    );
    assert.equal(rackColors.spark.toUpperCase(), rack["--spark"].toUpperCase());
  });
});
