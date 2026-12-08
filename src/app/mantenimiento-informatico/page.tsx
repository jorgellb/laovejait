import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  PageFaqs,
  PageHero,
  RelatedSystems,
  SplitSection,
} from "@/components/pages/PageChrome";
import { CyberButton } from "@/components/ui/CyberButton";
import { MaintenanceMaquette } from "@/components/graphics/ServiceMaquettes";
import { DiagramFigure } from "@/components/graphics/system-diagrams";
import { TechPanel } from "@/components/ui/GlowBorder";
import {
  companyConfig,
  mailHref,
  phoneHref,
  technicianHref,
  whatsappHref,
} from "@/config/company";
import { mantenimientoFaqs } from "@/data/faqs";
import { contactHref } from "@/data/site-nav";
import { documentMetadata } from "@/lib/metadata";
import { servicePageGraph } from "@/lib/schema";

const path = "/mantenimiento-informatico";

const pageTitle = "Mantenimiento informático para empresas | La Oveja IT";
const pageDescription =
  "Mantenimiento informático para empresas: revisiones de equipos, actualizaciones, copias, red y soporte. Cuota y plazos solo si constan en el contrato.";

export const metadata: Metadata = documentMetadata(
  path,
  pageTitle,
  pageDescription,
  { absolute: true },
);

const areas = [
  {
    href: "#puestos",
    index: "01",
    title: "Puestos y portátiles",
    body: "Revisión periódica del parque, antes de que el disco o la lentitud paren un puesto.",
  },
  {
    href: "#actualizaciones",
    index: "02",
    title: "Actualizaciones y protección",
    body: "Sistema, parches y estado de las herramientas. El riesgo baja; no desaparece.",
  },
  {
    href: "#redes",
    index: "03",
    title: "Servidores y redes",
    body: "Conectividad, recursos compartidos e impresoras, cuando el contrato los nombra.",
  },
  {
    href: "#copias",
    index: "04",
    title: "Copias de seguridad",
    body: "Comprobar que la tarea corre. Recuperar un archivo es otra prueba.",
  },
  {
    href: "#soporte",
    index: "05",
    title: "Soporte al negocio",
    body: "Canal directo, remoto o visita, para programas, PCs, impresoras y conexiones.",
  },
  {
    href: "#renovacion",
    index: "06",
    title: "Renovación con criterio",
    body: "Memoria, disco u obsolescencia, para no comprar un equipo que aún se puede ampliar.",
  },
] as const;

const contractPoints = [
  {
    title: "Cuota mensual o anual",
    body: "La cifra se acuerda en el presupuesto. Esta página no publica precios.",
  },
  {
    title: "Intervenciones definidas",
    body: "El número de actuaciones queda escrito en el contrato.",
  },
  {
    title: "Revisiones periódicas",
    body: "El calendario se fija de antemano, con la periodicidad que se firme.",
  },
  {
    title: "Preventivo y correctivo",
    body: "Cada modalidad entra en la forma en que el contrato la firma.",
  },
  {
    title: "Soporte según contrato",
    body: "Remoto o presencial, para programas, puestos, impresoras y conexiones, dentro del alcance.",
  },
  {
    title: "Tiempos de respuesta",
    body: "Un plazo de atención existe cuando el contrato lo documenta. Sin esa cláusula, la asistencia sigue los canales y el alcance firmados.",
  },
  {
    title: "Canales directos",
    body: "Teléfono, correo y WhatsApp de La Oveja IT.",
  },
  {
    title: "Factura con IVA",
    body: "La cuota se factura a la empresa con IVA. El presupuesto lo detalla antes de firmar.",
  },
  {
    title: "Presupuesto por equipos",
    body: "La cuota sale del número de dispositivos y de la infraestructura que entre en el alcance.",
  },
  {
    title: "Extras aparte",
    body: "Actuaciones, licencias o trabajos no incluidos se cotizan en un presupuesto separado.",
  },
  {
    title: "Reparaciones",
    body: "Una reparación o una pieza no queda cubierta por el solo hecho de tener el contrato.",
  },
] as const;

const advantages: Array<{ title: string; body: string; mark: ReactNode }> = [
  {
    title: "Menos incidencias",
    body: "Las revisiones adelantan fallos de disco, de espacio o de actualización que, si esperan, se convierten en una avería en hora de trabajo.",
    mark: (
      <Mark>
        <path d="M6 22 H26" />
        <path d="M8 22 V10 M16 22 V14 M24 22 V18" />
      </Mark>
    ),
  },
  {
    title: "Menos interrupciones",
    body: "El equipo deja de perder la mañana en una impresora o en un PC que no arranca cuando esa revisión ya tenía fecha.",
    mark: (
      <Mark>
        <path d="M5 16 H11 L15 9 L19 23 L23 16 H27" />
      </Mark>
    ),
  },
  {
    title: "Control del presupuesto informático",
    body: "La cuota mensual o anual se acuerda por el número de equipos. Lo que quede fuera se presupuesta antes de hacerlo.",
    mark: (
      <Mark>
        <rect x="8" y="6" width="16" height="20" />
        <path d="M12 12 H20 M12 16 H20 M12 20 H17" />
      </Mark>
    ),
  },
  {
    title: "Mejor conservación y seguridad",
    body: "Puestos actualizados y copias revisadas reducen el riesgo conocido. Una revisión no deja un sistema invulnerable, y la prueba de restauración solo existe si se contrata.",
    mark: (
      <Mark>
        <path d="M16 5 L25 9 V16 C25 22 16 27 16 27 C16 27 7 22 7 16 V9 Z" />
      </Mark>
    ),
  },
  {
    title: "Atención técnica organizada",
    body: "Hay un canal directo y un alcance escrito. La asistencia parte de lo que el contrato ya describe, no de una llamada que empieza de cero.",
    mark: (
      <Mark>
        <circle cx="8" cy="16" r="2.2" />
        <circle cx="16" cy="8" r="2.2" />
        <circle cx="16" cy="24" r="2.2" />
        <circle cx="24" cy="16" r="2.2" />
        <path d="M10 15.2 H14.2 M16 10.2 V21.8 M18 16 H21.6" />
      </Mark>
    ),
  },
  {
    title: "Mejor planificación de la inversión",
    body: "La revisión señala qué ampliar, qué reparar y qué sustituir, para no acumular varios cambios el mismo mes por falta de previsión.",
    mark: (
      <Mark>
        <path d="M6 24 H12 V18 H18 V12 H24 V6 H28" />
      </Mark>
    ),
  },
];

const places = [
  {
    href: "/cobertura",
    label: "Cobertura del Levante Almeriense",
  },
  {
    href: "/servicios-informaticos/vera#mantenimiento",
    label: "Empresas y almacenes en Vera",
  },
  {
    href: "/servicios-informaticos/huercal-overa#mantenimiento",
    label: "Naves y oficinas en Huércal-Overa",
  },
  {
    href: "/servicios-informaticos/cuevas-del-almanzora#mantenimiento",
    label: "Puestos en Cuevas del Almanzora",
  },
  {
    href: "/servicios-informaticos/pulpi#mantenimiento",
    label: "Administración de nave en Pulpí",
  },
  {
    href: "/servicios-informaticos/mojacar#mantenimiento",
    label: "Negocios de recepción en Mojácar",
  },
  {
    href: "/servicios-informaticos/garrucha#mantenimiento",
    label: "Comercios y oficinas en Garrucha",
  },
] as const;

function Mark({ children }: { children: ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      className="size-8 text-signal"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      {children}
    </svg>
  );
}

function CheckList({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-3 border border-border bg-background-panel/70 p-5">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3 text-sm leading-relaxed text-muted"
        >
          <span
            aria-hidden="true"
            className="mt-2 size-1.5 shrink-0 bg-signal"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function MantenimientoInformaticoPage() {
  const budget = contactHref({
    servicio: "mantenimiento",
    cta: "mantenimiento-presupuesto",
    origen: path,
  });
  const contract = contactHref({
    servicio: "mantenimiento",
    cta: "mantenimiento-contrato",
    origen: path,
  });

  return (
    <>
      <PageHero
        crumbs={[
          { name: "Inicio", href: "/" },
          { name: "Servicios", href: "/servicios" },
          { name: "Mantenimiento informático" },
        ]}
        eyebrow="CONTRATO PARA EMPRESAS"
        title="Mantenimiento informático para empresas: menos averías, más productividad y costes controlados"
        lead="Las averías, los equipos lentos y los cortes de conectividad paran el trabajo. Un contrato de mantenimiento organiza las revisiones y el soporte bajo condiciones acordadas: cuota, alcance e intervenciones quedan escritos antes de empezar."
        primaryHref={budget}
        primaryLabel="Solicitar presupuesto de mantenimiento"
        secondaryHref={technicianHref()}
        secondaryLabel="Hablar con un técnico"
        diagram={
          <div className="grid gap-4">
            <DiagramFigure
              title="Calendario de revisiones"
              layer="infra"
              play="boot"
              caption="Las revisiones hechas quedan en relieve y la próxima ya tiene fecha. En cada visita: parches, copia restaurada e inventario al día."
            >
              <MaintenanceMaquette />
            </DiagramFigure>
            <TechPanel>
              <p className="tech-label">SE FRENA EL DÍA</p>
              <ul className="mt-5 space-y-4 text-sm text-muted">
                <li>Un PC lento o sin espacio en el disco.</li>
                <li>Un programa o una impresora que dejan el puesto parado.</li>
                <li>
                  Una conexión que corta el acceso a carpetas o al servidor.
                </li>
                <li>
                  Una copia que nadie ha comprobado desde que se configuró.
                </li>
              </ul>
            </TechPanel>
          </div>
        }
      />

      <section className="border-b border-border px-4 py-16 sm:px-6">
        <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div>
            <p className="tech-label">POR QUÉ UN CONTRATO</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight">
              La avería cuesta horas de trabajo, no solo el arreglo
            </h2>
            <div className="mt-6 max-w-3xl space-y-4 text-muted">
              <p>
                Cuando un puesto no arranca, el programa de gestión se queda
                colgado o nadie imprime, se para el mostrador, la administración
                o el almacén. El coste aparece en retrasos y en gente esperando,
                además de la incidencia técnica.
              </p>
              <p>
                Contratar mantenimiento pasa de la llamada improvisada a un
                calendario de revisiones y a un canal de asistencia. Qué equipos
                entran, cuántas intervenciones cubre la cuota y qué queda fuera
                se acuerda en el presupuesto. Esta página no publica tarifas.
              </p>
            </div>
          </div>
          <TechPanel>
            <p className="tech-label">CÓMO SE EMPIEZA</p>
            <ol className="mt-5 space-y-4 text-sm text-muted">
              <li>
                <span className="font-mono text-signal">01</span>
                <span className="mt-1 block text-foreground">
                  Recuento de puestos, portátiles, servidor e impresoras.
                </span>
              </li>
              <li>
                <span className="font-mono text-signal">02</span>
                <span className="mt-1 block text-foreground">
                  Alcance escrito: revisiones, copias, red y soporte.
                </span>
              </li>
              <li>
                <span className="font-mono text-signal">03</span>
                <span className="mt-1 block text-foreground">
                  Cuota mensual o anual, factura con IVA y extras aparte.
                </span>
              </li>
            </ol>
          </TechPanel>
        </div>
      </section>

      <section className="border-b border-border px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="tech-label">ALCANCE</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight">
            Qué se revisa cuando el mantenimiento está contratado
          </h2>
          <p className="mt-4 max-w-3xl text-muted">
            Seis bloques habituales. Entra el que el contrato nombre. El detalle
            de cada uno está más abajo.
          </p>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {areas.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="group block h-full">
                  <TechPanel className="h-full transition-colors group-hover:border-signal">
                    <p className="font-mono text-sm tracking-[0.2em] text-signal">
                      {item.index}
                    </p>
                    <h3 className="mt-3 text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.body}
                    </p>
                  </TechPanel>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SplitSection
        index="01"
        id="puestos"
        title="Mantenimiento preventivo de ordenadores y portátiles"
        body={
          <>
            <p>
              La revisión periódica mira los equipos de sobremesa y los
              portátiles de la empresa para ver el fallo antes de que pare el
              trabajo. Se comprueba el rendimiento, el estado del disco y del
              almacenamiento, el espacio libre, los archivos temporales y los
              programas instalados.
            </p>
            <p>
              Cuando el puesto lo necesita y el contrato lo incluye, se hace la
              limpieza física. Si una máquina pide reparación o ampliación, se
              señala en esa revisión: no se espera a que deje de arrancar para
              decirlo.
            </p>
          </>
        }
        visual={
          <CheckList
            items={[
              "Calendario de revisión de sobremesa y portátiles.",
              "Rendimiento, disco, almacenamiento y espacio libre.",
              "Archivos temporales y programas instalados.",
              "Limpieza física cuando el puesto y el contrato lo piden.",
              "Aviso del equipo que necesita reparación o ampliación.",
            ]}
          />
        }
      />

      <SplitSection
        index="02"
        id="actualizaciones"
        title="Actualizaciones y estado de la protección"
        reverse
        body={
          <>
            <p>
              Un sistema sin parches acumula errores e incompatibilidades, y
              deja huecos que ya tienen corrección publicada. Supervisamos las
              actualizaciones del sistema operativo, los parches de seguridad y
              el estado de las herramientas de protección, procurando no
              interrumpir el trabajo.
            </p>
            <p>
              También se señala el software que ya no se mantiene y se
              recomiendan ajustes de cuentas y de dispositivos cuando el puesto
              lo pide. Actualizar y revisar la protección reduce el riesgo
              conocido. Ninguna revisión deja un sistema invulnerable.
            </p>
          </>
        }
        visual={
          <CheckList
            items={[
              "Actualizaciones del sistema operativo.",
              "Parches de seguridad aplicados con el puesto en cuenta.",
              "Estado de las herramientas de protección.",
              "Software obsoleto que conviene retirar o sustituir.",
              "Recomendaciones de cuentas y de dispositivos.",
            ]}
          />
        }
      />

      <SplitSection
        index="03"
        id="redes"
        title="Servidores, redes y conectividad"
        body={
          <>
            <p>
              Si el contrato incluye el servidor, se comprueba que el equipo y
              sus servicios siguen en condiciones de uso. En la red se
              diagnostica la conectividad, se miran los cortes y las
              configuraciones que impiden llegar a una carpeta, a una impresora
              o al programa compartido.
            </p>
            <p>
              Recursos compartidos, impresoras de red, configuraciones y
              permisos entran cuando están en el alcance. De esa revisión salen
              recomendaciones. El plazo de una vigilancia continua, si se
              quiere, tiene que estar escrito en el contrato: esta página no lo
              fija.
            </p>
          </>
        }
        visual={
          <CheckList
            items={[
              "Comprobación del servidor cuando forma parte del alcance.",
              "Diagnóstico de conectividad y de cortes.",
              "Recursos compartidos e impresoras de red.",
              "Configuración y permisos si el contrato los incluye.",
              "Recomendaciones, con el plazo de atención solo si está firmado.",
            ]}
          />
        }
      />

      <SplitSection
        index="04"
        id="copias"
        title="Copias de seguridad: que la tarea corra no basta"
        reverse
        body={
          <>
            <p>
              Las copias protegen documentos, bases de datos, archivos de
              clientes y el trabajo del día. En el mantenimiento se comprueba
              que las tareas configuradas se ejecutan, que los errores no pasan
              desapercibidos, que queda espacio en el destino y que la
              frecuencia configurada sigue siendo la acordada.
            </p>
            <p>
              Una tarea terminada dice que el trabajo corrió. Que los archivos
              se puedan recuperar es otra comprobación: la prueba de
              restauración se hace únicamente cuando está contratada.
            </p>
          </>
        }
        visual={
          <div className="grid gap-3">
            <TechPanel>
              <p className="tech-label">LA TAREA CORRIÓ</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                El programa de copia terminó, hay fecha y no muestra error. Eso
                indica que el trabajo se ejecutó, que había espacio y que la
                frecuencia configurada sigue en su sitio.
              </p>
            </TechPanel>
            <TechPanel>
              <p className="tech-label">EL ARCHIVO VUELVE</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Hace falta abrir una copia y recuperar un documento real. Esa
                prueba de restauración se hace solo si el contrato la incluye.
              </p>
            </TechPanel>
          </div>
        }
      />

      <SplitSection
        index="05"
        id="soporte"
        title="Soporte para quien trabaja con esos equipos"
        body={
          <>
            <p>
              El canal es directo: teléfono, correo y WhatsApp. La asistencia
              cubre incidencias de programas, ordenadores, impresoras y
              conexiones, dentro de lo contratado. Muchas se resuelven en
              remoto. El hardware, la impresora o la red pueden pedir visita en
              el Levante Almeriense.
            </p>
            <p>
              Remoto o presencial se decide según la incidencia y según lo que
              el contrato haya firmado. La visita forma parte de esa asistencia
              acordada.
            </p>
          </>
        }
        visual={
          <TechPanel>
            <p className="tech-label">CANALES</p>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <a href={phoneHref()} className="hover:text-signal">
                  {companyConfig.phone}
                </a>
              </li>
              <li>
                <a href={mailHref()} className="hover:text-signal">
                  {companyConfig.email}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex flex-col gap-3">
              <CyberButton href={technicianHref()} variant="secondary">
                Hablar con un técnico
              </CyberButton>
              <CyberButton href={whatsappHref()} variant="ghost">
                Pedir información por WhatsApp
              </CyberButton>
            </div>
          </TechPanel>
        }
      />

      <SplitSection
        index="06"
        id="renovacion"
        title="Asesoramiento antes de renovar un equipo"
        reverse
        body={
          <>
            <p>
              Un ordenador lento no siempre hay que sustituirlo. A veces basta
              más memoria RAM, un disco nuevo o retirar software que ya no se
              usa. La revisión distingue el puesto que se puede ampliar del que
              ya es obsolescencia real.
            </p>
            <p>
              Esa recomendación ordena la inversión: se compra lo que el parque
              pide y se evita cambiar varios equipos a la vez por no haberlo
              visto antes. La pieza o el equipo nuevo se presupuesta aparte de
              la cuota.
            </p>
          </>
        }
        visual={
          <CheckList
            items={[
              "Ampliar memoria cuando el puesto aún sirve.",
              "Sustituir almacenamiento antes de perder el disco.",
              "Marcar el equipo que ya no compensa mantener.",
              "Evitar compras que la revisión no respalda.",
              "Presupuestar la pieza o el equipo fuera de la cuota.",
            ]}
          />
        }
      />

      <section
        id="contrato"
        className="scroll-mt-28 border-b border-signal/40 bg-background-secondary/40 px-4 py-16 sm:px-6"
      >
        <div className="mx-auto max-w-7xl">
          <p className="tech-label">CONTRATO</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight">
            La cuota, las intervenciones y los plazos se escriben antes de
            firmar
          </h2>
          <p className="mt-4 max-w-3xl text-muted">
            Cada empresa contrata el número de equipos, la infraestructura y la
            asistencia que necesita. El presupuesto detalla periodicidad,
            intervenciones, canales, exclusiones y, si se compromete uno, el
            tiempo de respuesta.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {contractPoints.map((item) => (
              <li
                key={item.title}
                className="border border-border bg-background p-4"
              >
                <h3 className="font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 border border-signal/50 bg-signal/5 px-4 py-4 text-sm leading-relaxed">
            Las reparaciones, las piezas y los trabajos no nombrados en el
            contrato se presupuestan aparte. La cuota no los absorbe por
            defecto.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CyberButton href={budget}>
              Solicitar presupuesto de mantenimiento
            </CyberButton>
            <CyberButton href={contract} variant="secondary">
              Consultar contrato de mantenimiento
            </CyberButton>
          </div>
        </div>
      </section>

      <section
        id="ventajas"
        className="scroll-mt-28 border-b border-border px-4 py-16 sm:px-6"
      >
        <div className="mx-auto max-w-7xl">
          <p className="tech-label">PARA LA EMPRESA</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight">
            Seis efectos de mantener el parque con contrato
          </h2>
          <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {advantages.map((item) => (
              <li key={item.title}>
                <TechPanel className="h-full">
                  {item.mark}
                  <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.body}
                  </p>
                </TechPanel>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-border px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="tech-label">LEVANTE ALMERIENSE</p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight">
            El mismo contrato, contado en cada municipio
          </h2>
          <p className="mt-4 max-w-3xl text-muted">
            El servicio no cambia de pueblo: puestos, actualizaciones, copias,
            red de oficina y soporte según lo firmado. La ficha local explica
            cómo encaja en almacenes, recepciones o negocios pequeños, y vuelve
            a esta página.
          </p>
          <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {places.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  scroll
                  className="flex min-h-16 items-center justify-between border border-border bg-background-panel px-4 py-4 text-sm hover:border-signal hover:text-signal"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="font-mono text-signal">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedSystems path={path} />

      <PageFaqs
        items={mantenimientoFaqs}
        jsonLd={servicePageGraph({
          path,
          name: "Mantenimiento informático para empresas",
          description: pageDescription,
          crumbs: [
            { name: "Inicio", path: "/" },
            { name: "Servicios", path: "/servicios" },
            { name: "Mantenimiento informático", path },
          ],
          faqs: mantenimientoFaqs,
        })}
        defaultService="Mantenimiento informático"
        origen={path}
        cta="mantenimiento-final"
      />
    </>
  );
}
