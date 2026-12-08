const items = [
  "IA PRIVADA",
  "RAG EMPRESARIAL",
  "SERVIDORES",
  "CIBERSEGURIDAD",
  "REDES",
  "BACKUPS",
  "SOPORTE LOCAL",
  "AUTOMATIZACIÓN",
];

export function TrustBar() {
  const sequence = [...items, ...items];
  return (
    <section
      aria-label="Capacidades"
      className="marquee-mask overflow-hidden border-b border-border bg-background-secondary/80"
    >
      <div className="marquee-track py-5">
        {sequence.map((item, index) => (
          <span
            key={`${item}-${index}`}
            aria-hidden={index >= items.length ? true : undefined}
            className="mx-6 inline-flex items-center gap-6 font-mono text-[0.7rem] tracking-[0.26em] text-muted"
          >
            <span className="size-1.5 bg-signal/60" aria-hidden="true" />
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
