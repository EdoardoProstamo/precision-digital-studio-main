import { useState } from "react";
import { FAQ_ITEMS } from "@/lib/siteConfig";
import ScrollReveal from "./ScrollReveal";

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="section-padding bg-muted pattern-dots">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Domande Frequenti</h2>
          <p className="text-muted-foreground text-lg">
            Le risposte alle domande più comuni dei nostri clienti.
          </p>
        </ScrollReveal>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, index) => (
            <ScrollReveal key={index} delay={index * 80}>
              <div className="bg-card rounded-xl border border-border overflow-hidden">
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between gap-4"
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                >
                  <span className="font-medium text-foreground text-sm md:text-base">
                    {item.question}
                  </span>
                  <span
                    className="text-primary text-xl transition-transform duration-200 shrink-0"
                    style={{
                      transform: openIndex === index ? "rotate(45deg)" : "rotate(0deg)",
                    }}
                  >
                    +
                  </span>
                </button>
                <div
                  className="overflow-hidden transition-all duration-300 ease-out"
                  style={{
                    maxHeight: openIndex === index ? "200px" : "0",
                    opacity: openIndex === index ? 1 : 0,
                  }}
                >
                  <p className="px-6 pb-5 text-muted-foreground text-sm leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
