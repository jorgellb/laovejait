import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { municipalities } from "./dossiers/catalog.ts";
import {
  coastPoints,
  distanceToPolyline,
  hq,
  landPolygon,
  links,
  pointInPolygon,
  reliefs,
  seaBands,
  towns,
} from "./territory.ts";

describe("carta del Levante", () => {
  it("covers the same municipalities as the coverage pages", () => {
    assert.deepEqual(
      towns.map((town) => town.slug).sort(),
      municipalities.map((item) => item.slug).sort(),
    );
    for (const town of towns) {
      const municipality = municipalities.find(
        (item) => item.slug === town.slug,
      );
      assert.equal(town.name, municipality?.name, town.slug);
    }
  });

  it("places every town on land", () => {
    for (const town of towns) {
      assert.ok(
        pointInPolygon([town.x, town.y], landPolygon),
        `${town.slug} cae en el mar`,
      );
    }
  });

  it("puts the coastal towns on the coast", () => {
    for (const slug of ["garrucha", "carboneras"]) {
      const town = towns.find((item) => item.slug === slug);
      assert.ok(town, slug);
      const distance = distanceToPolyline([town.x, town.y], coastPoints);
      assert.ok(distance <= 24, `${slug} a ${distance.toFixed(1)} de la costa`);
    }
  });

  it("links every town to the office in Vera, nearest first", () => {
    const office = towns.find((town) => town.slug === hq);
    assert.ok(office);
    assert.equal(links.length, towns.length - 1);
    for (const link of links) {
      assert.ok(link.d.startsWith(`M${office.x} ${office.y} `), link.slug);
    }
    const lengths = links.map((link) => link.length);
    assert.deepEqual(
      lengths,
      [...lengths].sort((a, b) => a - b),
    );
  });

  it("draws closed contours and deepening sea bands", () => {
    assert.ok(reliefs.length >= 4);
    for (const relief of reliefs) {
      assert.ok(relief.rings.length >= 3, relief.id);
      for (const ring of relief.rings) assert.match(ring.d, /Z$/);
    }
    const depths = seaBands.map((band) => band.depth);
    assert.deepEqual(
      depths,
      [...depths].sort((a, b) => a - b),
    );
  });
});
