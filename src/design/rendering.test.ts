import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import { contrastRatio, readCustomProperties } from "./contrast.ts";
import { atRuleBlocks, cssRules, stripComments } from "./css-blocks.ts";

const src = join(dirname(fileURLToPath(import.meta.url)), "..");
const css = stripComments(readFileSync(join(src, "app/globals.css"), "utf8"));
const root = readCustomProperties(css, ":root");

function tsxFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return tsxFiles(path);
    return entry.name.endsWith(".tsx") ? [path] : [];
  });
}

/** `hex` seen through a layer of black at `opacity` (sRGB compositing). */
function underBlack(hex: string, opacity: number): string {
  const channels = hex
    .replace("#", "")
    .match(/../g)
    ?.map((pair) => Math.round(parseInt(pair, 16) * (1 - opacity)));
  return `#${(channels ?? []).map((c) => c.toString(16).padStart(2, "0")).join("")}`;
}

describe("lo que ve el visitante", () => {
  it("lets display classes set their own headline width", () => {
    const headingDefault = (rule: { selector: string; body: string }) =>
      /^h1\s*,\s*h2\s*,\s*h3\s*,\s*h4$/.test(rule.selector) &&
      rule.body.includes("font-variation-settings");
    const base = atRuleBlocks(css, /@layer\s+base\s*\{/g);
    const layered = atRuleBlocks(css, /@layer\s+[\w-]+\s*\{/g);

    assert.ok(
      base.blocks.some((block) => cssRules(block.body).some(headingDefault)),
      "la anchura por defecto de h1–h4 debe ir en @layer base",
    );
    assert.ok(
      !cssRules(layered.outside).some(headingDefault),
      "una regla h1–h4 fuera de capa gana a .display-hero",
    );
  });

  it("keeps sector-card text readable over its picture", () => {
    const card = readFileSync(
      join(src, "components/home/SectorPreview.tsx"),
      "utf8",
    );
    const layer = card.match(/className="duotone[^"]*"/)?.[0] ?? "";
    const opacities = [...layer.matchAll(/opacity-(\d+)\b/g)].map(
      (match) => Number(match[1]) / 100,
    );
    assert.ok(opacities.length > 0, "la capa de imagen declara su opacidad");
    // Peor caso: un píxel negro de la ilustración bajo el texto, a la
    // opacidad más alta (al apuntar), sobre el fondo de la tarjeta.
    const behind = underBlack(
      root["--background-panel"],
      Math.max(...opacities),
    );
    for (const fg of ["--muted", "--signal"]) {
      const ratio = contrastRatio(root[fg], behind);
      assert.ok(ratio >= 4.5, `${fg} sobre ${behind}: ${ratio.toFixed(2)}`);
    }
  });

  it("re-scopes the tokens wherever night is painted", () => {
    const offenders: string[] = [];
    for (const file of tsxFiles(src)) {
      for (const match of readFileSync(file, "utf8").matchAll(
        /"([^"]*\bbg-noche\b[^"]*)"/g,
      )) {
        if (!/(^|\s)noche(\s|$)/.test(match[1])) {
          offenders.push(`${relative(src, file)}: "${match[1]}"`);
        }
      }
    }
    assert.deepEqual(offenders, []);
  });

  it("shows illustrations as they are in forced-colors mode", () => {
    const { blocks } = atRuleBlocks(
      css,
      /@media\s*\(forced-colors:\s*active\)\s*\{/g,
    );
    const rule = blocks
      .flatMap((block) => cssRules(block.body))
      .find((candidate) => candidate.selector.includes(".duotone img"));
    assert.ok(rule, "falta .duotone img en @media (forced-colors: active)");
    assert.match(rule.body, /mix-blend-mode:\s*normal/);
    assert.match(rule.body, /filter:\s*none/);
  });

  it("never takes the focus outline away from buttons and links", () => {
    // El contorno global de :focus-visible es el único indicador que
    // sobrevive al modo de alto contraste: ningún botón ni enlace lo quita.
    const offenders = cssRules(css)
      .filter((rule) =>
        /\.(btn|card-link|eyebrow)\b|(^|,)\s*a\b/.test(rule.selector),
      )
      .filter((rule) => /outline\s*:\s*(none|0)\b/.test(rule.body))
      .map((rule) => rule.selector);
    assert.deepEqual(offenders, []);
  });
});
