import Link from "next/link";
import { SectionFrame } from "@/components/graphics/SectionFrame";
import { IsoScene } from "@/components/graphics/IsoScenes";
import { CyberButton } from "@/components/ui/CyberButton";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contactHref } from "@/data/site-nav";

const areas = [
  {
    glyph: "inteligencia-artificial",
    plate: "bg-salina/55",
    title: "Inteligencia artificial",
    href: "/inteligencia-artificial",
    body: "Consultar conocimiento propio, asistir a personas y ejecutar tareas con límites. El modelo entra cuando hay fuentes, permisos y un proceso medible.",
    items: [
      "RAG sobre documentación interna",
      "Agentes con aprobación humana",
      "Integración con ERP, correo y APIs",
    ],
  },
  {
    glyph: "infraestructura",
    plate: "bg-calima/55",
    title: "Infraestructura",
    href: "/infraestructura-ti",
    body: "Servidores, almacenamiento e identidad para que la oficina no dependa de un equipo sin copias ni inventario.",
    items: [
      "Windows Server y Linux",
      "Virtualización y NAS",
      "Monitorización y migraciones",
    ],
  },
  {
    glyph: "ciberseguridad",
    plate: "bg-amatista/55",
    title: "Ciberseguridad",
    href: "/ciberseguridad",
    body: "Menos superficie de ataque y mejor recuperación. Capas visibles: identidad, perímetro, puesto, datos y backup probado.",
    items: [
      "MFA y control de acceso",
      "Firewall y endpoint",
      "Copias recuperables",
    ],
  },
  {
    glyph: "redes",
    plate: "bg-vidrio/55",
    title: "Redes",
    href: "/redes-wifi-tpv",
    body: "Separamos oficina, invitados, TPV e IoT. La cobertura se diseña alrededor del uso: hotel, restaurante, nave o comercio.",
    items: ["Wi-Fi profesional", "VLAN y guest", "Cableado y TPV"],
  },
  {
    glyph: "soporte",
    plate: "bg-albero/60",
    title: "Soporte",
    href: "/soporte-tecnico",
    body: "Diagnóstico de causa raíz en puesto, servidor, red y software. Remoto cuando basta; visita en la comarca cuando hay que tocar la instalación.",
    items: [
      "Incidencia y documentación",
      "PCs, servidor y red",
      "De la avería al mantenimiento",
    ],
  },
  {
    glyph: "mantenimiento",
    plate: "bg-calima/40",
    title: "Mantenimiento",
    href: "/mantenimiento-informatico",
    body: "Contrato para revisar ordenadores, servidores, red y copias antes de que paren la oficina. La cuota y el alcance se escriben en el presupuesto.",
    items: [
      "Revisión periódica",
      "Actualizaciones y copias",
      "Soporte dentro del contrato",
    ],
  },
];

export function Capabilities() {
  return (
    <SectionFrame id="capacidades" aliasId="servicios" className="scroll-mt-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Capacidades"
          title="Una sola infraestructura. Varias capas de capacidad."
          description="Cada área tiene página propia. Aquí solo el diferencial y el siguiente enlace."
        />
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {areas.map((area, index) => (
            <li key={area.href}>
              <Link
                href={area.href}
                className="card-link reveal flex h-full flex-col p-2"
                style={{ "--i": index % 3 } as React.CSSProperties}
              >
                <span
                  className={`iso-plate grid h-48 place-items-center rounded-[0.95rem] ${area.plate}`}
                >
                  <IsoScene id={area.glyph} className="h-40 w-auto" />
                </span>
                <span className="flex flex-1 flex-col px-4 pt-6 pb-4 sm:px-5">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {area.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {area.body}
                  </p>
                  <ul className="mt-6 space-y-2 border-t border-border pt-5 font-mono text-[0.64rem] tracking-[0.12em] text-muted uppercase">
                    {area.items.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span aria-hidden="true" className="text-signal/60">
                          —
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-auto flex items-center gap-2 pt-7 font-mono text-[0.68rem] tracking-[0.16em] text-signal uppercase">
                    Abrir {area.title.toLowerCase()}
                    <span aria-hidden="true" className="card-arrow">
                      →
                    </span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <CyberButton href="/servicios">Ver el sistema completo</CyberButton>
          <p className="text-sm text-muted">
            ¿Un proceso que podría resolver la IA?{" "}
            <Link
              href={contactHref({
                servicio: "ia",
                cta: "home-capacidad-ia",
                origen: "/",
              })}
              className="text-signal underline-offset-4 hover:underline"
            >
              Diagnosticar un proceso
            </Link>
          </p>
        </div>
      </div>
    </SectionFrame>
  );
}
