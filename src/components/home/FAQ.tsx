import Link from "next/link";
import { SectionFrame } from "@/components/graphics/SectionFrame";
import { FAQItem } from "@/components/ui/FAQItem";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FaqItem as Faq } from "@/data/faqs";

export function FAQ({
  items,
  title = "Preguntas frecuentes",
  eyebrow = "Preguntas",
  id = "faq",
}: {
  items: Faq[];
  title?: string;
  eyebrow?: string;
  id?: string;
}) {
  return (
    <SectionFrame id={id}>
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading eyebrow={eyebrow} title={title} />
          <p className="reveal mt-6 text-muted">
            ¿Tu caso no aparece?{" "}
            <Link
              href="/contacto"
              className="text-signal underline-offset-4 hover:underline"
            >
              Cuéntanoslo
            </Link>
            .
          </p>
        </div>
        <div className="reveal border-t border-border">
          {items.map((item) => (
            <FAQItem
              key={item.question}
              question={item.question}
              answer={item.answer}
            />
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
