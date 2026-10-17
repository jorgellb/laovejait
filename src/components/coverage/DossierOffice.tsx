import { TechPanel } from "@/components/ui/GlowBorder";
import type { Municipality, OfficeTask } from "@/data/dossiers/types";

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

function Ledger({ tasks }: { tasks: OfficeTask[] }) {
  return (
    <dl className="mt-8 divide-y divide-border border border-border">
      {tasks.map((task) => (
        <div
          key={task.label}
          className="grid gap-2 px-4 py-4 sm:grid-cols-[16rem_minmax(0,1fr)] sm:gap-8"
        >
          <dt className="font-semibold">{task.label}</dt>
          <dd className="text-sm text-muted">{task.detail}</dd>
        </div>
      ))}
    </dl>
  );
}

function Tiles({ tasks }: { tasks: OfficeTask[] }) {
  return (
    <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {tasks.map((task) => (
        <li key={task.label}>
          <TechPanel className="h-full">
            <h3 className="text-base font-semibold">{task.label}</h3>
            <p className="mt-2 text-sm text-muted">{task.detail}</p>
          </TechPanel>
        </li>
      ))}
    </ul>
  );
}

function Timeline({ tasks }: { tasks: OfficeTask[] }) {
  return (
    <ol className="mt-8 space-y-5 border-l border-cyan/40 pl-5">
      {tasks.map((task) => (
        <li key={task.label} className="relative">
          <span className="absolute top-1.5 -left-[1.45rem] size-2 bg-cyan" />
          <h3 className="font-semibold">{task.label}</h3>
          <p className="mt-1 text-sm text-muted">{task.detail}</p>
        </li>
      ))}
    </ol>
  );
}

function Indexed({ tasks }: { tasks: OfficeTask[] }) {
  return (
    <ol className="mt-8 space-y-4">
      {tasks.map((task, index) => (
        <li key={task.label} className="flex gap-4">
          <span className="font-mono text-2xl text-cyan/80">
            {String(index + 1).padStart(2, "0")}
          </span>
          <div>
            <h3 className="font-semibold">{task.label}</h3>
            <p className="mt-1 text-sm text-muted">{task.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function SplitGroups({
  tasks,
  leftTitle,
  rightTitle,
}: {
  tasks: OfficeTask[];
  leftTitle: string;
  rightTitle: string;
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
            {(group as OfficeTask[]).map((task) => (
              <li key={task.label}>
                <h3 className="font-semibold">{task.label}</h3>
                <p className="mt-1 text-sm text-muted">{task.detail}</p>
              </li>
            ))}
          </ul>
        </TechPanel>
      ))}
    </div>
  );
}

function Clusters({ tasks }: { tasks: OfficeTask[] }) {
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
            {group.map((task) => (
              <li key={task.label}>
                <h3 className="text-sm font-semibold">{task.label}</h3>
                <p className="mt-1 text-sm text-muted">{task.detail}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function Letter({ tasks }: { tasks: OfficeTask[] }) {
  return (
    <div className="mt-8 max-w-3xl space-y-6">
      {tasks.map((task, index) => (
        <article key={task.label}>
          <h3 className="font-semibold">
            <span className="mr-2 font-mono text-xs text-cyan">
              {String(index + 1).padStart(2, "0")}
            </span>
            {task.label}
          </h3>
          <p className="mt-2 text-sm text-muted">{task.detail}</p>
        </article>
      ))}
    </div>
  );
}

function Matrix({ tasks }: { tasks: OfficeTask[] }) {
  return (
    <ul className="mt-8 grid gap-px bg-border sm:grid-cols-2">
      {tasks.map((task) => (
        <li key={task.label} className="bg-background p-4">
          <h3 className="font-mono text-[0.72rem] tracking-[0.12em] text-cyan uppercase">
            {task.label}
          </h3>
          <p className="mt-2 text-sm text-muted">{task.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export function DossierOffice({ municipality }: { municipality: Municipality }) {
  const { tasks } = municipality.office;
  const layout = municipality.layout;

  return (
    <div>
      <Heading municipality={municipality} />
      {layout === "vera-hub" ? <Ledger tasks={tasks} /> : null}
      {layout === "mojacar-season" ? <Tiles tasks={tasks} /> : null}
      {layout === "garrucha-watch" ? <Timeline tasks={tasks} /> : null}
      {layout === "huercal-stack" ? <Indexed tasks={tasks} /> : null}
      {layout === "cuevas-span" ? (
        <SplitGroups
          tasks={tasks}
          leftTitle="EL PUESTO DE SEDE"
          rightTitle="PAPEL, CORREO Y COPIA"
        />
      ) : null}
      {layout === "pulpi-twin" ? <Matrix tasks={tasks} /> : null}
      {layout === "carboneras-dual" ? (
        <SplitGroups
          tasks={tasks}
          leftTitle="EL EQUIPO DEL LOCAL"
          rightTitle="IMPRESIÓN, CUENTAS Y ARCHIVO"
        />
      ) : null}
      {layout === "antas-baseline" ? (
        <ul className="mt-8 max-w-3xl space-y-4">
          {tasks.map((task) => (
            <li key={task.label} className="flex gap-3">
              <span className="mt-2 size-1.5 shrink-0 bg-cyan" />
              <div>
                <h3 className="font-semibold">{task.label}</h3>
                <p className="mt-1 text-sm text-muted">{task.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
      {layout === "turre-profiles" ? <Clusters tasks={tasks} /> : null}
      {layout === "bedar-scan" ? <Letter tasks={tasks} /> : null}
      {layout === "lubrin-letter" ? (
        <div className="mt-8 max-w-3xl border border-border px-5 py-2">
          {tasks.map((task) => (
            <article key={task.label} className="border-b border-border py-4 last:border-b-0">
              <h3 className="font-semibold">{task.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{task.detail}</p>
            </article>
          ))}
        </div>
      ) : null}
      {layout === "gallardos-corridor" ? (
        <ol className="mt-8 grid gap-3 lg:grid-cols-2">
          {tasks.map((task, index) => (
            <li key={task.label} className="border border-border bg-[#050914] p-4">
              <p className="font-mono text-[0.62rem] tracking-[0.16em] text-cyan">
                PUESTO {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-semibold">{task.label}</h3>
              <p className="mt-2 text-sm text-muted">{task.detail}</p>
            </li>
          ))}
        </ol>
      ) : null}
    </div>
  );
}
