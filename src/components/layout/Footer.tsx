import Link from "next/link";
import {
  companyConfig,
  formatPostalAddress,
  mailHref,
  phoneHref,
  whatsappHref,
} from "@/config/company";
import { footerPrioritySectors, iaSectorPath } from "@/data/ia-sectors";
import { municipalities, municipalityHref } from "@/data/municipalities";

import { contactHref, serviceLinks } from "@/data/site-nav";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background-secondary">
      <span aria-hidden="true" className="section-seam" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-5">
        <div>
          <p className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-7 grid-cols-2 gap-0.5"
            >
              <span className="bg-signal" />
              <span className="border border-signal" />
              <span className="border border-spark/80" />
              <span className="bg-spark/80" />
            </span>
            <span className="font-mono text-[0.68rem] tracking-[0.26em] text-foreground">
              {companyConfig.legalName.toUpperCase()}
            </span>
          </p>
          <p className="mt-5 max-w-sm text-sm text-pretty text-muted">
            {companyConfig.tagline}
          </p>
          <p className="mt-6 flex items-center gap-2.5 font-mono text-[0.62rem] tracking-[0.18em] text-muted uppercase">
            <span aria-hidden="true" className="port size-1.5 text-signal" />
            Vera · Levante Almeriense
          </p>
        </div>

        <div>
          <p className="tech-label">Servicios</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link
                href="/inteligencia-artificial"
                scroll
                className="text-muted transition-colors hover:text-signal"
              >
                Inteligencia artificial
              </Link>
            </li>
            {serviceLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  scroll
                  className="text-muted transition-colors hover:text-signal"
                >
                  {item.label.replace(", Wi-Fi y TPV", "")}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="tech-label">IA por sector</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link
                href="/ia-por-sector"
                scroll
                className="text-muted transition-colors hover:text-signal"
              >
                Todos los modelos
              </Link>
            </li>
            {footerPrioritySectors.map((item) => (
              <li key={item.slug}>
                <Link
                  href={iaSectorPath(item.slug)}
                  scroll
                  className="text-muted transition-colors hover:text-signal"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="tech-label">Cobertura</p>
          <ul className="mt-4 space-y-2 text-sm">
            {municipalities.map((item) => (
              <li key={item.slug}>
                <Link
                  href={municipalityHref(item.slug)}
                  scroll
                  className="text-muted transition-colors hover:text-signal"
                >
                  Informático en {item.name}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/cobertura"
                scroll
                className="text-signal hover:underline"
              >
                Mapa del Levante Almeriense
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="tech-label">Contacto</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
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
            <li>
              <a
                href={whatsappHref()}
                className="hover:text-signal"
                rel="noopener noreferrer"
                target="_blank"
              >
                WhatsApp
              </a>
            </li>
            <li>
              <Link
                href={contactHref({ cta: "footer", origen: "/" })}
                scroll
                className="hover:text-signal"
              >
                Diagnóstico
              </Link>
            </li>
            <li className="pt-4">{formatPostalAddress()}</li>
            <li>
              <Link href="/aviso-legal" className="hover:text-signal">
                Aviso legal
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className="hover:text-signal">
                Privacidad
              </Link>
            </li>
            <li>
              <Link href="/cookies" className="hover:text-signal">
                Cookies
              </Link>
            </li>
            <li>
              <Link
                href="/terminos-y-condiciones"
                className="hover:text-signal"
              >
                Términos y condiciones
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {companyConfig.copyrightYear} {companyConfig.legalName}
          </p>
          <p>
            Infraestructura informática, seguridad e inteligencia artificial
            para empresas del Levante Almeriense.
          </p>
        </div>
      </div>
    </footer>
  );
}
