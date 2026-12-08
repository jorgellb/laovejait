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
            className="grid size-7 flex-none place-items-center rounded-full bg-calima text-tinta transition-[rotate,background-color,color] duration-300 group-open:rotate-45 group-open:bg-foreground group-open:text-on-foreground"
          >
            <svg viewBox="0 0 12 12" className="size-3">
              <path
                d="M6 1v10M1 6h10"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </span>
      </summary>
      <p className="max-w-3xl pb-6 text-sm leading-relaxed text-pretty text-muted sm:text-base">
        {answer}
      </p>
    </details>
  );
}
