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

describe("identidad anterior retirada", () => {
  it("drops the neon class names and Geist", () => {
    assert.deepEqual(
      filesMatching(/\bcyan\b|\bviolet\b|\bGeist\b|section-veil/),
      [],
    );
  });
});
