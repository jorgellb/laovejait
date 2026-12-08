"use client";

import Link from "next/link";
import { useActionState } from "react";
import { submitContact } from "@/app/contacto/actions";
import { CyberButton } from "@/components/ui/CyberButton";
import { GlowBorder } from "@/components/ui/GlowBorder";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { municipalities } from "@/data/municipalities";
import { serviceInquiryOptions } from "@/data/services";

const initialState = { ok: false, error: "", success: "" };

export function ContactForm({
  defaultService = "",
  sector = "",
  sectorLabel = "",
  cta = "",
  origen = "",
  headingAs: Heading = "h3",
}: {
  defaultService?: string;
  sector?: string;
  sectorLabel?: string;
  cta?: string;
  origen?: string;
  /** h2 cuando el formulario es la pieza principal de la página. */
  headingAs?: "h2" | "h3";
}) {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState,
  );
  const processLabel = sector ? "Proceso que quieres mejorar" : "Mensaje";

  return (
    <GlowBorder className="relative p-5 sm:p-7">
      <Eyebrow>Solicitud</Eyebrow>
      <Heading className="mt-3 text-xl font-semibold tracking-[-0.02em]">
        Diagnóstico inicial
      </Heading>
      {sectorLabel ? (
        <p className="mt-2 font-mono text-[0.62rem] tracking-[0.16em] text-signal uppercase">
          Modelo {"//"} {sectorLabel}
        </p>
      ) : null}
      <form action={formAction} className="mt-6 grid gap-4">
        <input type="hidden" name="sector" value={sector} />
        <input type="hidden" name="cta" value={cta} />
        <input type="hidden" name="origen" value={origen} />
        <input type="hidden" name="source_url" value={origen} />
        <input type="hidden" name="source_page" value={origen} />
        <input type="hidden" name="cta_position" value={cta} />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-foreground/90">
            Nombre
            <input name="name" required autoComplete="name" className="field" />
          </label>
          <label className="grid gap-2 text-sm text-foreground/90">
            Empresa
            <input
              name="company"
              required
              autoComplete="organization"
              className="field"
            />
          </label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm text-foreground/90">
            Email
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              className="field"
            />
          </label>
          <label className="grid gap-2 text-sm text-foreground/90">
            Teléfono
            <input
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              className="field"
            />
          </label>
        </div>
        <label className="grid gap-2 text-sm text-foreground/90">
          Municipio
          <select
            name="municipality"
            required
            className="field"
            defaultValue=""
          >
            <option value="" disabled>
              Selecciona
            </option>
            {municipalities.map((item) => (
              <option key={item.slug} value={item.name}>
                {item.name}
              </option>
            ))}
            <option value="Otro">Otro</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm text-foreground/90">
          Servicio
          <select
            name="service"
            required
            className="field"
            defaultValue={defaultService}
          >
            <option value="" disabled>
              Selecciona
            </option>
            {serviceInquiryOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm text-foreground/90">
          {processLabel}
          <textarea name="message" required rows={5} className="field" />
        </label>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
        >
          <input name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <label className="flex items-start gap-3 text-sm text-muted">
          <input
            name="privacy"
            type="checkbox"
            value="on"
            required
            className="mt-1 size-4 accent-signal"
          />
          <span>
            He leído y acepto la{" "}
            <Link
              href="/privacidad"
              className="text-signal underline-offset-2 hover:underline"
            >
              política de privacidad
            </Link>
            .
          </span>
        </label>
        {state.error ? (
          <p className="text-sm text-red-300" role="alert">
            {state.error}
          </p>
        ) : null}
        {state.success ? (
          <p className="text-sm text-signal" role="status">
            {state.success}
          </p>
        ) : null}
        <CyberButton type="submit" disabled={pending}>
          {pending ? "Enviando…" : "Solicitar diagnóstico"}
        </CyberButton>
      </form>
    </GlowBorder>
  );
}
