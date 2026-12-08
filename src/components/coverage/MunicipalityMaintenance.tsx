import { SoftItem } from "@/components/coverage/dossier-motion";
import { CyberButton } from "@/components/ui/CyberButton";
import { TechPanel } from "@/components/ui/GlowBorder";
import {
  companyConfig,
  mailHref,
  phoneHref,
  technicianHref,
} from "@/config/company";
import type { Municipality } from "@/data/municipalities";
import { contactHref } from "@/data/site-nav";

const scope = [
  {
    title: "Ordenadores y portátiles",
    body: "Revisión periódica, rendimiento, almacenamiento y aviso si conviene reparar o ampliar.",
  },
  {
    title: "Actualizaciones",
    body: "Sistema, parches y estado de la protección. Una revisión reduce riesgo conocido; no deja el sistema invulnerable.",
  },
  {
    title: "Red e impresoras",
    body: "Conectividad, carpetas compartidas e impresoras, cuando el contrato las incluye.",
  },
  {
    title: "Copias de seguridad",
    body: "Se comprueba que la tarea corre. Recuperar un archivo es una prueba distinta y solo si se contrata.",
  },
  {
    title: "Soporte acordado",
    body: "Remoto o visita en la comarca, por los canales de La Oveja y dentro de lo firmado.",
  },
  {
    title: "Renovación con criterio",
    body: "Memoria, disco u obsolescencia, antes de proponer un equipo nuevo.",
  },
] as const;

export function MunicipalityMaintenance({
  municipality,
}: {
  municipality: Municipality;
}) {
  const block = municipality.maintenance;
  const origen = `/servicios-informaticos/${municipality.slug}`;
  const budget = contactHref({
    servicio: "mantenimiento",
    cta: "municipio-mantenimiento",
    origen,
  });

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
      <div>
        <p className="tech-label">{block.eyebrow}</p>
        <h2 className="mt-3 max-w-3xl text-2xl font-semibold tracking-tight sm:text-3xl">
          {block.title}
        </h2>
        <SoftItem
          index={0}
          layout={municipality.layout}
          phase="maintenance"
          className="mt-4 max-w-3xl space-y-4 text-muted"
        >
          <p>{block.lead}</p>
          <p>{block.development}</p>
        </SoftItem>
        <p className="mt-6 max-w-3xl text-sm font-medium text-foreground">
          {block.cta}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <CyberButton href="/mantenimiento-informatico">
            Ver mantenimiento informático
          </CyberButton>
          <CyberButton href={budget} variant="secondary">
            Solicitar presupuesto
          </CyberButton>
          <CyberButton href={technicianHref()} variant="ghost">
            Pedir información por WhatsApp
          </CyberButton>
        </div>
        <p className="mt-4 text-sm text-muted">
          <a href={phoneHref()} className="hover:text-signal">
            {companyConfig.phone}
          </a>
          <span aria-hidden="true" className="px-2">
            /
          </span>
          <a href={mailHref()} className="hover:text-signal">
            {companyConfig.email}
          </a>
        </p>
      </div>
      <TechPanel>
        <p className="tech-label">ALCANCE DEL CONTRATO</p>
        <p className="mt-3 text-sm text-muted">
          El mismo servicio en toda la comarca. Entra lo que el contrato nombre.
        </p>
        <ul className="mt-5 space-y-4">
          {scope.map((item, index) => (
            <SoftItem
              key={item.title}
              as="li"
              index={index + 1}
              layout={municipality.layout}
              phase="maintenance"
            >
              <h3 className="text-sm font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.body}</p>
            </SoftItem>
          ))}
        </ul>
      </TechPanel>
    </div>
  );
}
