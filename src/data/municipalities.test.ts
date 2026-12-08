import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, it } from "node:test";
import { municipalities } from "./dossiers/catalog.ts";
import type { Municipality } from "./dossiers/types.ts";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "../..");

const stillSlugs = [
  "antas",
  "carboneras",
  "cuevas-del-almanzora",
  "garrucha",
  "huercal-overa",
  "los-gallardos",
  "lubrin",
  "mojacar",
  "pulpi",
  "turre",
  "vera",
];

const skipKeys = new Set([
  "slug",
  "name",
  "province",
  "nearby",
  "src",
  "businessProfile",
  "layout",
  "secondaryHref",
]);

function collectCopy(
  value: unknown,
  path: string,
  acc: Array<{ path: string; slug: string; value: string }>,
  slug: string,
) {
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed.length >= 28) {
      acc.push({ path, slug, value: trimmed });
    }
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((entry, index) => {
      collectCopy(entry, `${path}[${index}]`, acc, slug);
    });
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) {
      if (skipKeys.has(key)) continue;
      collectCopy(entry, `${path}.${key}`, acc, slug);
    }
  }
}

function stripTownNames(input: string, names: string[]) {
  let text = input.toLowerCase();
  for (const name of names) {
    text = text.replaceAll(name.toLowerCase(), "§");
  }
  return text.replace(/\s+/g, " ").trim();
}

describe("municipalities coverage media", () => {
  it("keeps a public geography map on every municipality", () => {
    assert.equal(municipalities.length, 12);
    for (const item of municipalities) {
      assert.equal(typeof item.map.lat, "number");
      assert.equal(typeof item.map.lon, "number");
    }
  });

  it("publishes stills for every coverage illustration on disk", () => {
    for (const slug of stillSlugs) {
      const item = municipalities.find((entry) => entry.slug === slug);
      assert.ok(item?.image, slug);
      const file = join(
        root,
        "public/images/cobertura",
        `mantenimiento-informatico-ia-${slug}-web.jpg`,
      );
      assert.equal(existsSync(file), true, file);
    }
    assert.equal(municipalities.filter((item) => item.image).length, 11);
    const bedar = municipalities.find((item) => item.slug === "bedar");
    assert.equal(bedar?.image, null);
  });

  it("publishes contact and municipal images from the sitemap", () => {
    const sitemap = readFileSync(join(root, "src/app/sitemap.ts"), "utf8");
    assert.match(sitemap, /path: "\/contacto"/);
    assert.match(sitemap, /priority: 0\.85/);
    assert.match(sitemap, /images: item\.image/);
    assert.equal(sitemap.includes("new Date()"), false);
  });
});

describe("municipality dossiers are unique", () => {
  const names = municipalities
    .map((item) => item.name)
    .sort((a, b) => b.length - a.length);

  it("assigns a distinct layout to each municipality", () => {
    const layouts = municipalities.map((item) => item.layout);
    assert.equal(new Set(layouts).size, 12);
  });

  it("does not reuse hero, story, FAQ or closing titles across towns", () => {
    const keys: Array<keyof Municipality> = [
      "heroTitle",
      "storyTitle",
      "faqTitle",
      "closingTitle",
      "focusTitle",
      "nearbyTitle",
      "metaTitle",
      "metaDescription",
      "indexHeading",
      "cardBlurb",
      "eyebrow",
      "primaryCta",
    ];
    for (const key of keys) {
      const stripped = municipalities.map((item) =>
        stripTownNames(String(item[key]), names),
      );
      assert.equal(
        new Set(stripped).size,
        12,
        `${key} still looks templated after stripping town names`,
      );
    }
  });

  it("keeps titles and descriptions inside a search-result range", () => {
    for (const item of municipalities) {
      assert.ok(
        item.metaTitle.length >= 45 && item.metaTitle.length <= 65,
        `${item.slug} title ${item.metaTitle.length}: ${item.metaTitle}`,
      );
      assert.ok(
        item.metaDescription.length >= 110 &&
          item.metaDescription.length <= 170,
        `${item.slug} description ${item.metaDescription.length}: ${item.metaDescription}`,
      );
      assert.match(item.indexHeading, /informático/i);
      assert.ok(item.indexHeading.includes(item.name));
      assert.match(item.metaTitle, /^Informático en /);
    }
  });

  it("stores four unique FAQs on every dossier", () => {
    const questions: string[] = [];
    for (const item of municipalities) {
      assert.equal(item.faqs.length, 4, item.slug);
      for (const faq of item.faqs) {
        questions.push(faq.question);
      }
    }
    assert.equal(questions.length, 48);
    assert.equal(new Set(questions).size, 48);
  });

  it("keeps municipal maintenance copy unique to each town", () => {
    const fields = ["eyebrow", "title", "lead", "development", "cta"] as const;
    for (const field of fields) {
      const raw = municipalities.map((item) => item.maintenance[field].trim());
      assert.equal(new Set(raw).size, 12, `maintenance.${field}`);
      if (field === "eyebrow") continue;
      const stripped = raw.map((value) => stripTownNames(value, names));
      assert.equal(
        new Set(stripped).size,
        12,
        `maintenance.${field} still looks templated after stripping town names`,
      );
    }
    for (const item of municipalities) {
      assert.ok(
        item.maintenance.title.includes(item.name),
        `${item.slug} maintenance title`,
      );
      assert.ok(item.maintenance.lead.length >= 80, item.slug);
      assert.ok(item.maintenance.development.length >= 80, item.slug);
      assert.ok(item.maintenance.cta.length >= 40, item.slug);
    }
    const source = readFileSync(
      join(root, "src/components/coverage/MunicipalityTemplate.tsx"),
      "utf8",
    );
    assert.equal(source.split("<MunicipalityMaintenance").length - 1, 12);
  });

  it("gives every town a full office desk with unique wording", () => {
    const labels: string[] = [];
    const details: string[] = [];
    for (const item of municipalities) {
      assert.equal(item.office.tasks.length, 12, item.slug);
      assert.ok(item.office.title.length >= 28, item.slug);
      for (const task of item.office.tasks) {
        labels.push(task.label);
        details.push(task.detail);
        assert.ok(task.detail.length >= 40, `${item.slug}: ${task.label}`);
      }
    }
    assert.equal(new Set(labels).size, labels.length);
    assert.equal(new Set(details).size, details.length);
  });

  it("does not repeat long copy between municipalities", () => {
    const acc: Array<{ path: string; slug: string; value: string }> = [];
    for (const item of municipalities) {
      collectCopy(item, item.slug, acc, item.slug);
    }
    const byValue = new Map<string, string[]>();
    for (const entry of acc) {
      const list = byValue.get(entry.value) ?? [];
      list.push(`${entry.slug}:${entry.path}`);
      byValue.set(entry.value, list);
    }
    const collisions = [...byValue.entries()].filter(
      ([, paths]) => new Set(paths.map((path) => path.split(":")[0])).size > 1,
    );
    assert.deepEqual(
      collisions.map(([value, paths]) => ({ value, paths })),
      [],
    );
  });
});
