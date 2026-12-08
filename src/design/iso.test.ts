import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { isoBox, isoPath, isoPoint } from "./iso.ts";

describe("proyección isométrica de las escenas", () => {
  it("lleva x hacia abajo a la derecha, y hacia abajo a la izquierda y z hacia arriba", () => {
    assert.deepEqual(isoPoint(0, 0, 0), [0, 0]);
    assert.deepEqual(isoPoint(10, 0, 0), [8.66, 5]);
    assert.deepEqual(isoPoint(0, 10, 0), [-8.66, 5]);
    assert.deepEqual(isoPoint(0, 0, 10), [0, -10]);
  });

  it("dibuja la tapa de una caja como un rombo cerrado", () => {
    const box = isoBox({ x: 0, y: 0, z: 0, w: 10, d: 10, h: 0 });
    assert.equal(box.top, "0,0 8.66,5 0,10 -8.66,5");
  });

  it("pone la cara x a la derecha de la cara y", () => {
    const box = isoBox({ x: 0, y: 0, z: 0, w: 20, d: 20, h: 10 });
    const xs = (points: string) =>
      points.split(" ").map((pair) => Number(pair.split(",")[0]));
    assert.ok(Math.min(...xs(box.right)) >= 0);
    assert.ok(Math.max(...xs(box.left)) <= 0);
  });

  it("traza recorridos abiertos y cerrados", () => {
    assert.equal(
      isoPath([
        [0, 0, 0],
        [10, 0, 0],
      ]),
      "M0 0L8.66 5",
    );
    assert.equal(
      isoPath(
        [
          [0, 0, 0],
          [10, 0, 0],
          [10, 10, 0],
        ],
        true,
      ),
      "M0 0L8.66 5L0 10Z",
    );
  });
});
