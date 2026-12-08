import {
  SoftItem,
  StackPulse,
  StackRail,
} from "@/components/coverage/dossier-motion";
import { TechPanel } from "@/components/ui/GlowBorder";
import type {
  Municipality,
  MunicipalityLayout,
  OfficeTask,
} from "@/data/dossiers/types";

function Heading({ municipality }: { municipality: Municipality }) {
  return (
    <>
      <p className="tech-label">{municipality.office.eyebrow}</p>
      <h2 className="mt-3 max-w-3xl text-2xl font-semibold sm:text-3xl">
        {municipality.office.title}
      </h2>
      <p className="mt-4 max-w-3xl text-muted">{municipality.office.lead}</p>
    </>
  );
}

function Ledger({
  tasks,
  layout,
}: {
  tasks: OfficeTask[];
  layout: MunicipalityLayout;
}) {
  return (
    <dl className="mt-8 divide-y divide-border border border-border">
      {tasks.map((task, index) => (
        <SoftItem
          key={task.label}
          index={index}
          layout={layout}
          className="grid gap-2 px-4 py-4 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-8"
        >
          <dt className="font-semibold">{task.label}</dt>
          <dd className="text-sm text-muted">{task.detail}</dd>
        </SoftItem>
      ))}
    </dl>
  );
}

function Tiles({
  tasks,
  layout,
}: {
  tasks: OfficeTask[];
  layout: MunicipalityLayout;
}) {
  return (
    <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task, index) => (
        <SoftItem
          key={task.label}
          as="li"
          index={index}
          layout={layout}
          className="h-full"
        >
          <TechPanel className="h-full">
            <h3 className="text-base font-semibold">{task.label}</h3>
            <p className="mt-2 text-sm text-muted">{task.detail}</p>
          </TechPanel>
        </SoftItem>
      ))}
    </ul>
  );
}

function Timeline({
  tasks,
  layout,
}: {
  tasks: OfficeTask[];
  layout: MunicipalityLayout;
}) {
  return (
    <ol className="mt-8 space-y-5 border-l border-signal/40 pl-5">
      {tasks.map((task, index) => (
        <SoftItem
          key={task.label}
          as="li"
          index={index}
          layout={layout}
          className="relative"
        >
          <span className="absolute top-1.5 -left-[1.45rem] size-2 bg-signal" />
          <h3 className="font-semibold">{task.label}</h3>
          <p className="mt-1 text-sm text-muted">{task.detail}</p>
        </SoftItem>
      ))}
    </ol>
  );
}

function Indexed({
  tasks,
  layout,
}: {
  tasks: OfficeTask[];
  layout: MunicipalityLayout;
}) {
  return (
    <ol className="relative mt-8 space-y-4 overflow-x-clip pl-6">
      <StackRail count={tasks.length} />
      <StackPulse count={tasks.length} />
      {tasks.map((task, index) => (
        <SoftItem
          key={task.label}
          as="li"
          index={index}
          layout={layout}
          className="relative flex gap-4"
        >
          <span
            aria-hidden
            className="absolute top-2 -left-[1.82rem] size-2.5 bg-signal"
          />
          <span className="font-mono text-2xl text-signal/80">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-semibold">{task.label}</h3>
            <p className="mt-1 text-sm text-muted">{task.detail}</p>
          </div>
        </SoftItem>
      ))}
    </ol>
  );
}

function SplitGroups({
  tasks,
  leftTitle,
  rightTitle,
  layout,
}: {
  tasks: OfficeTask[];
  leftTitle: string;
  rightTitle: string;
  layout: MunicipalityLayout;
}) {
  const left = [tasks[0], tasks[2], tasks[3], tasks[6], tasks[7], tasks[10]];
  const right = [tasks[1], tasks[4], tasks[5], tasks[8], tasks[9], tasks[11]];
  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-2">
      {[
        [leftTitle, left],
        [rightTitle, right],
      ].map(([title, group]) => (
        <TechPanel key={String(title)}>
          <p className="tech-label">{title as string}</p>
          <ul className="mt-4 space-y-4">
            {(group as OfficeTask[]).map((task, index) => (
              <SoftItem key={task.label} as="li" index={index} layout={layout}>
                <h3 className="font-semibold">{task.label}</h3>
                <p className="mt-1 text-sm text-muted">{task.detail}</p>
              </SoftItem>
            ))}
          </ul>
        </TechPanel>
      ))}
    </div>
  );
}

function Clusters({
  tasks,
  layout,
}: {
  tasks: OfficeTask[];
  layout: MunicipalityLayout;
}) {
  const groups = [
    ["LA MÁQUINA", tasks.slice(0, 4)],
    ["CUENTAS Y PROGRAMAS", tasks.slice(4, 8)],
    ["ARCHIVOS Y PERIFÉRICOS", tasks.slice(8, 12)],
  ] as const;
  return (
    <div className="mt-8 grid gap-4 lg:grid-cols-3">
      {groups.map(([title, group]) => (
        <section key={title} className="border border-border p-4">
          <p className="tech-label">{title}</p>
          <ul className="mt-4 space-y-4">
            {group.map((task, index) => (
              <SoftItem key={task.label} as="li" index={index} layout={layout}>
                <h3 className="text-sm font-semibold">{task.label}</h3>
                <p className="mt-1 text-sm text-muted">{task.detail}</p>
              </SoftItem>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Letter({
  tasks,
  layout,
}: {
  tasks: OfficeTask[];
  layout: MunicipalityLayout;
}) {
  return (
    <div className="mt-8 max-w-3xl space-y-6">
      {tasks.map((task, index) => (
        <SoftItem key={task.label} as="article" index={index} layout={layout}>
          <h3 className="font-semibold">
            <span className="mr-2 font-mono text-xs text-signal">
              {String(index + 1).padStart(2, "0")}
            </span>
            {task.label}
          </h3>
          <p className="mt-2 text-sm text-muted">{task.detail}</p>
        </SoftItem>
      ))}
    </div>
  );
}

function Matrix({
  tasks,
  layout,
}: {
  tasks: OfficeTask[];
  layout: MunicipalityLayout;
}) {
  return (
    <ul className="mt-8 grid gap-px bg-border sm:grid-cols-2">
      {tasks.map((task, index) => (
        <SoftItem
          key={task.label}
          as="li"
          index={index}
          layout={layout}
          className="bg-background p-4"
        >
          <h3 className="font-mono text-[0.72rem] tracking-[0.12em] text-signal uppercase">
            {task.label}
          </h3>
          <p className="mt-2 text-sm text-muted">{task.detail}</p>
        </SoftItem>
      ))}
    </ul>
  );
}

export function DossierOffice({
  municipality,
}: {
  municipality: Municipality;
}) {
  const { tasks } = municipality.office;
  const layout = municipality.layout;

  return (
    <div>
      <Heading municipality={municipality} />
      {layout === "vera-hub" ? <Ledger tasks={tasks} layout={layout} /> : null}
      {layout === "mojacar-season" ? (
        <Tiles tasks={tasks} layout={layout} />
      ) : null}
      {layout === "garrucha-watch" ? (
        <Timeline tasks={tasks} layout={layout} />
      ) : null}
      {layout === "huercal-stack" ? (
        <Indexed tasks={tasks} layout={layout} />
      ) : null}
      {layout === "cuevas-span" ? (
        <SplitGroups
          tasks={tasks}
          layout={layout}
          leftTitle="EL PUESTO DE SEDE"
          rightTitle="PAPEL, CORREO Y COPIA"
        />
      ) : null}
      {layout === "pulpi-twin" ? (
        <Matrix tasks={tasks} layout={layout} />
      ) : null}
      {layout === "carboneras-dual" ? (
        <SplitGroups
          tasks={tasks}
          layout={layout}
          leftTitle="EL EQUIPO DEL LOCAL"
          rightTitle="IMPRESIÓN, CUENTAS Y ARCHIVO"
        />
      ) : null}
      {layout === "antas-baseline" ? (
        <ul className="mt-8 max-w-3xl space-y-4">
          {tasks.map((task, index) => (
            <SoftItem
              key={task.label}
              as="li"
              index={index}
              layout={layout}
              className="flex gap-3"
            >
              <span className="mt-2 size-1.5 shrink-0 bg-signal" />
              <div>
                <h3 className="font-semibold">{task.label}</h3>
                <p className="mt-1 text-sm text-muted">{task.detail}</p>
              </div>
            </SoftItem>
          ))}
        </ul>
      ) : null}
      {layout === "turre-profiles" ? (
        <Clusters tasks={tasks} layout={layout} />
      ) : null}
      {layout === "bedar-scan" ? (
        <Letter tasks={tasks} layout={layout} />
      ) : null}
      {layout === "lubrin-letter" ? (
        <div className="mt-8 max-w-3xl border border-border px-5 py-2">
          {tasks.map((task, index) => (
            <SoftItem
              key={task.label}
              as="article"
              index={index}
              layout={layout}
              className="border-b border-border py-4 last:border-b-0"
            >
              <h3 className="font-semibold">{task.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {task.detail}
              </p>
            </SoftItem>
          ))}
        </div>
      ) : null}
      {layout === "gallardos-corridor" ? (
        <ol className="mt-8 grid gap-3 lg:grid-cols-2">
          {tasks.map((task, index) => (
            <SoftItem
              key={task.label}
              as="li"
              index={index}
              layout={layout}
              className="border border-border bg-[#050914] p-4"
            >
              <p className="font-mono text-[0.62rem] tracking-[0.16em] text-signal">
                PUESTO {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-semibold">{task.label}</h3>
              <p className="mt-2 text-sm text-muted">{task.detail}</p>
            </SoftItem>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
