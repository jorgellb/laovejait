import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  collaborations,
  getSectorCollaboration,
  partnerLinkRel,
} from "./collaborations.ts";
import { getIaSector } from "./ia-sectors.ts";

describe("collaborations", () => {
  it("attaches VeodarDental to the dental clinic sector", () => {
    const item = getSectorCollaboration("clinicas-dentales");
    assert.ok(item);
    assert.equal(item.id, "veodardental");
    assert.equal(
      item.product.url,
      "https://veodar.com/sectores/salud/veodardental/",
    );
    assert.equal(item.partner.url, "https://veodar.com/");
    assert.equal(getSectorCollaboration("retail"), undefined);
  });

  it("keeps partner links followable", () => {
    const tokens = partnerLinkRel.split(/\s+/);
    for (const blocked of ["nofollow", "sponsored", "ugc", "noreferrer"]) {
      assert.ok(!tokens.includes(blocked), `rel must not contain ${blocked}`);
    }
  });

  it("only points at sectors and URLs that exist", () => {
    for (const item of collaborations) {
      assert.ok(getIaSector(item.sectorSlug), item.sectorSlug);
      assert.match(item.product.url, /^https:\/\//);
      assert.match(item.partner.url, /^https:\/\//);
      assert.ok(item.layers.length >= 4 && item.layers.length <= 8);
      assert.equal(
        new Set(item.layers.map((layer) => layer.code)).size,
        item.layers.length,
      );
      assert.ok(item.figures.length > 0);
      assert.match(item.source.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
    }
  });
});
