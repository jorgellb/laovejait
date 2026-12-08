import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const src = join(dirname(fileURLToPath(import.meta.url)), "..");

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    if (/\.test\.ts$/.test(entry.name)) return [];
    return /\.(ts|tsx|css)$/.test(entry.name) ? [path] : [];
  });
}

function filesMatching(pattern: RegExp): string[] {
  return sourceFiles(src)
    .filter((file) => pattern.test(readFileSync(file, "utf8")))
    .map((file) => relative(src, file));
}

describe("identidades anteriores retiradas", () => {
  it("retires the communications cabinet", () => {
    assert.deepEqual(
      filesMatching(
        /\bArchivo\(|Archivo_|--font-archivo|Martian_Mono|label-tape|label-print|PatchPanel|PageCable|page-cable|section-jack|\bScrews\b|<Jack\b|ui\/Jack|\bpp-[a-z]|\b(?:bg|border|from|to|text)-rack\b|className="[^"]*\brack\b|\.rack\b|--pair-|--led-|corner-shape/,
      ),
      [],
    );
  });

  it("drops the neon class names and Geist", () => {
    assert.deepEqual(
      filesMatching(/\bcyan\b|\bviolet\b|\bGeist\b|section-veil/),
      [],
    );
  });

  it("illustrations use duotone", () => {
    const withoutDuotone = filesMatching(/from "next\/image"/).filter(
      (file) => !readFileSync(join(src, file), "utf8").includes("duotone"),
    );
    assert.deepEqual(withoutDuotone, []);
  });

  it("drops the neon hex values", () => {
    assert.deepEqual(
      filesMatching(
        /#00f0ff|#bf00ff|#62f6ff|#031014|#030712|#050914|#080d18|#0b1120|#94a3b8|#f8fafc|#64748b|#1e293b|rgba\(\s*(0,\s*240,\s*255|191,\s*0,\s*255)/i,
      ),
      [],
    );
  });
});
