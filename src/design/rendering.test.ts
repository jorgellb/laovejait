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
  it("lets display classes narrow their headlines", () => {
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

  it("sizes the page cable in rem, like the content it runs beside", () => {
    const { blocks } = atRuleBlocks(css, /@media\s*\(min-width:[^)]*\)\s*\{/g);
    const cable = blocks.filter((block) =>
      cssRules(block.body).some(
        (rule) =>
          rule.selector === ".page-cable" &&
          /(?<![-\w])left\s*:/.test(rule.body),
      ),
    );
    assert.equal(cable.length, 1);
    assert.match(cable[0].prelude, /min-width:\s*[\d.]+rem/);
    for (const rule of cssRules(cable[0].body)) {
      const left = rule.body.match(/(?<![-\w])left\s*:([^;]*)/)?.[1];
      if (left) assert.doesNotMatch(left, /px/, `${rule.selector}: ${left}`);
    }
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

  it("re-scopes the tokens wherever equipment black is painted", () => {
    const offenders: string[] = [];
    for (const file of tsxFiles(src)) {
      for (const match of readFileSync(file, "utf8").matchAll(
        /"([^"]*\bbg-rack\b[^"]*)"/g,
      )) {
        if (!/(^|\s)rack(\s|$)/.test(match[1])) {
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

  it("keeps a focus ring on the clipped primary button in forced-colors mode", () => {
    // Sin corner-shape el botón se recorta con clip-path y el foco se pinta
    // con box-shadow, que el modo de alto contraste elimina: hace falta un
    // contorno real (transparente fuera de ese modo) dibujado por dentro.
    const { blocks } = atRuleBlocks(
      css,
      /@supports\s+not\s*\(corner-shape:\s*bevel\)\s*\{/g,
    );
    const rule = blocks
      .flatMap((block) => cssRules(block.body))
      .find((candidate) => candidate.selector === ".btn-primary:focus-visible");
    assert.ok(rule, "falta .btn-primary:focus-visible sin corner-shape");
    assert.match(rule.body, /outline:\s*\d+px\s+solid\s+transparent/);
    assert.match(rule.body, /outline-offset:\s*-\d+px/);
  });
});
