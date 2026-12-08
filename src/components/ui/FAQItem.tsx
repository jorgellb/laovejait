export function FAQItem({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  return (
    <details className="faq group border-b border-border">
      <summary className="cursor-pointer list-none py-5 font-medium text-foreground transition-colors marker:hidden hover:text-signal [&::-webkit-details-marker]:hidden">
        <span className="flex items-start justify-between gap-6">
          <span className="text-pretty">{question}</span>
          <span
            aria-hidden="true"
            className="grid size-6 flex-none place-items-center border border-foreground font-mono text-foreground transition-[rotate,background-color,color] duration-300 group-open:rotate-45 group-open:bg-foreground group-open:text-on-foreground"
          >
            +
          </span>
        </span>
      </summary>
      <p className="max-w-3xl pb-6 text-sm leading-relaxed text-pretty text-muted sm:text-base">
        {answer}
      </p>
    </details>
  );
}
