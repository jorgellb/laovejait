import { SectionFrame } from "@/components/graphics/SectionFrame";
import { ContactForm } from "@/components/contact/ContactForm";
import { CyberButton } from "@/components/ui/CyberButton";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { technicianHref } from "@/config/company";

export function FinalCTA({
  showForm = true,
  defaultService = "",
  origen = "/",
  cta = "final",
}: {
  showForm?: boolean;
  defaultService?: string;
  origen?: string;
  cta?: string;
}) {
  return (
    <SectionFrame id="contacto" className="scroll-mt-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-[-10%] h-[40rem] w-[40rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,0.08),transparent_65%)]"
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_minmax(0,28rem)] lg:gap-20">
        <div>
          <Eyebrow>Siguiente paso</Eyebrow>
          <h2 className="display-section reveal mt-5">
            Tu infraestructura no debería frenar a tu empresa.
          </h2>
          <p className="lead reveal mt-6 max-w-xl">
            Cuéntanos qué necesitas mejorar: servidores, red, seguridad, soporte
            técnico o automatización mediante inteligencia artificial.
            Analizaremos el problema y plantearemos una solución adecuada a tu
            entorno.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <CyberButton href="/contacto">Solicitar diagnóstico</CyberButton>
            <CyberButton href={technicianHref()} variant="secondary">
              Hablar con un técnico
            </CyberButton>
          </div>
        </div>
        {showForm ? (
          <ContactForm
            defaultService={defaultService}
            origen={origen}
            cta={cta}
          />
        ) : null}
      </div>
    </SectionFrame>
  );
}
