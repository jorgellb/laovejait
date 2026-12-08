import Link from "next/link";
import { patchPorts, portX, type PatchPort } from "@/data/patch-panel";
import { layerNames, layers } from "@/design/layers";

const patched = patchPorts.filter((port) => port.href);
const order = new Map(patched.map((port, index) => [port.n, index]));

const delay = (d: number) => ({ "--d": d }) as React.CSSProperties;

/** Rack ear: the flange that bolts the panel to the cabinet. */
function Ear() {
  return (
    <span aria-hidden="true" className="pp-ear relative w-4 flex-none sm:w-7">
      <span className="screw top-3 left-1/2 -translate-x-1/2" />
      <span className="screw bottom-3 left-1/2 -translate-x-1/2" />
    </span>
  );
}

function PortFace({ port }: { port: PatchPort }) {
  return (
    <>
      <span className="pp-num">{String(port.n).padStart(2, "0")}</span>
      <span className={port.label ? "label-tape pp-tape" : "pp-tape"}>
        {port.label}
      </span>
      <span className="pp-leds">
        <span className="pp-led" />
        <span className="pp-act" />
      </span>
      <span className="pp-jack">
        {port.layer ? <span className="pp-plug" /> : null}
      </span>
    </>
  );
}

/**
 * The home page signature: a 24-port patch panel. Each patched port is a
 * link to the service its cable carries; on load the cords plug in one by
 * one and their link lights come on. Server component, no client JS.
 */
export function PatchPanel() {
  return (
    <figure className="rack pp relative border border-rack shadow-[0_24px_48px_-30px_rgba(18,20,22,0.7)]">
      <span aria-hidden="true" className="pp-tail" />
      <div className="flex items-stretch">
        <Ear />
        <div className="min-w-0 flex-1 border-x border-border">
          <ol className="grid grid-cols-12 gap-y-3 pt-3 pb-3 lg:grid-cols-24 lg:pb-0">
            {patchPorts.map((port) => {
              const index = order.get(port.n);
              if (index === undefined || !port.href || !port.layer) {
                return (
                  <li key={port.n} aria-hidden="true" className="pp-port">
                    <PortFace port={port} />
                  </li>
                );
              }
              return (
                <li
                  key={port.n}
                  data-layer={port.layer}
                  className="pp-port pp-patched"
                  style={delay(index)}
                >
                  <Link
                    href={port.href}
                    aria-label={`${port.label} · ${layerNames[port.layer]}`}
                    className="pp-link"
                  >
                    <PortFace port={port} />
                  </Link>
                </li>
              );
            })}
          </ol>
          <div aria-hidden="true" className="relative hidden lg:block">
            <svg
              viewBox="0 0 1200 140"
              preserveAspectRatio="none"
              fill="none"
              className="block h-24 w-full"
            >
              {patched.map((port, index) => {
                const x = portX(port.n, 24);
                const bundle = 560 + index * 7;
                return (
                  <path
                    key={port.n}
                    data-layer={port.layer}
                    className="boot-draw stroke-layer"
                    style={delay(index)}
                    d={`M${x} 0 C${x} 70 ${bundle} 70 ${bundle} 140`}
                    pathLength={100}
                    strokeWidth={3}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </svg>
            <span className="pp-gland" />
          </div>
        </div>
        <Ear />
      </div>
      <figcaption className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border px-5 py-3 sm:px-7">
        <span className="sr-only">
          Panel de parcheo: cada cable lleva a una capa de servicio.
        </span>
        {layers.map((layer) => (
          <span
            key={layer}
            data-layer={layer}
            className="tech-label flex items-center gap-2"
          >
            <span aria-hidden="true" className="h-[3px] w-5 bg-layer" />
            {layerNames[layer]}
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
