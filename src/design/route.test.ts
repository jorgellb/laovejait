import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  distanceAlong,
  linearEasing,
  roundedPath,
  routeLength,
  routeSchedule,
  shiftRoute,
} from "./route.ts";

describe("trazado de las líneas de ruta", () => {
  it("deja una recta sin curvas", () => {
    assert.equal(
      roundedPath(
        [
          [0, 0],
          [100, 0],
        ],
        10,
      ),
      "M0 0L100 0",
    );
  });

  it("redondea un giro con un arco del radio pedido", () => {
    assert.equal(
      roundedPath(
        [
          [0, 0],
          [100, 0],
          [100, 50],
        ],
        10,
      ),
      "M0 0L90 0A10 10 0 0 1 100 10L100 50",
    );
  });

  it("gira en sentido contrario cuando la ruta tuerce a la izquierda", () => {
    assert.equal(
      roundedPath(
        [
          [0, 50],
          [100, 50],
          [100, 0],
        ],
        10,
      ),
      "M0 50L90 50A10 10 0 0 0 100 40L100 0",
    );
  });

  it("encoge el radio cuando un tramo no da para la curva", () => {
    assert.equal(
      roundedPath(
        [
          [0, 0],
          [10, 0],
          [10, 100],
        ],
        20,
      ),
      "M0 0L5 0A5 5 0 0 1 10 5L10 100",
    );
  });

  it("mide la ruta contando el arco y no la esquina", () => {
    const route = [
      [0, 0],
      [100, 0],
      [100, 50],
    ] as const;
    assert.equal(routeLength(route, 10), 145.71);
    assert.equal(routeLength(route, 0), 150);
  });

  it("sitúa una estación por la distancia recorrida hasta ella", () => {
    const route = [
      [0, 0],
      [100, 0],
      [100, 50],
    ] as const;
    assert.equal(distanceAlong(route, 10, [50, 0]), 50);
    assert.equal(distanceAlong(route, 10, [100, 30]), 125.71);
  });

  it("rechaza una estación que no está sobre la ruta", () => {
    assert.throws(() =>
      distanceAlong(
        [
          [0, 0],
          [100, 0],
        ],
        0,
        [50, 20],
      ),
    );
  });

  it("desplaza la ruta para que un punto quede en el origen", () => {
    assert.deepEqual(
      shiftRoute(
        [
          [10, 20],
          [110, 20],
        ],
        [110, 20],
      ),
      [
        [-100, 0],
        [0, 0],
      ],
    );
  });
});

describe("horario de la ficha que recorre la ruta", () => {
  it("se para en cada estación salvo en la última y llega a velocidad constante", () => {
    const plan = routeSchedule([0, 50, 100], 100, { speed: 50, hold: 0.5 });
    assert.equal(plan.duration, 3);
    assert.deepEqual(plan.arrivals, [0, 1.5, 3]);
    assert.equal(plan.keyTimes, "0;0.1667;0.5;0.6667;1");
    assert.equal(plan.keyPoints, "0;0;0.5;0.5;1");
  });

  it("sigue hasta el final de la ruta si la última estación queda antes", () => {
    const plan = routeSchedule([0, 40], 100, { speed: 100, hold: 0.2 });
    assert.equal(plan.duration, 1.4);
    assert.deepEqual(plan.arrivals, [0, 0.6]);
    assert.equal(plan.keyTimes, "0;0.1429;0.4286;0.5714;1");
    assert.equal(plan.keyPoints, "0;0;0.4;0.4;1");
  });
});

describe("curva de la ficha para CSS", () => {
  it("convierte el horario en una función linear() con sus paradas", () => {
    const plan = routeSchedule([0, 50, 100], 100, { speed: 50, hold: 0.5 });
    assert.equal(
      linearEasing(plan),
      "linear(0 0%, 0 16.67%, 0.5 50%, 0.5 66.67%, 1 100%)",
    );
  });

  it("admite una parada más larga en una estación concreta", () => {
    const plan = routeSchedule([0, 50, 100], 100, {
      speed: 50,
      hold: [0.5, 1.5],
    });
    assert.equal(plan.duration, 4);
    assert.deepEqual(plan.arrivals, [0, 1.5, 4]);
  });
});
