import { Container } from "@/components/ui/container";
import { PillButton } from "@/components/ui/pill-button";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Do you take freelance commissions?",
    a: "We work on structured project engagements and monthly growth partnerships. We do not do one-off hourly freelancing because our work focuses on end-to-end commercial outcomes rather than disconnected design tasks.",
  },
  {
    q: "What industries or clients do you usually work with?",
    a: "We work primarily with established SMEs, retail brands, exporters, hospitality groups, and ambitious venture founders across Sri Lanka and regional markets looking to build sustainable customer growth.",
  },
  {
    q: "How long does a typical project take?",
    a: "Brand and strategic foundations typically take 4 to 6 weeks. Full website architecture and custom digital deployment take 6 to 8 weeks. Growth optimization runs on quarterly cycles.",
  },
  {
    q: "What file formats will I receive?",
    a: "You receive full, unrestricted ownership of all raw design files (Figma, vectors, SVG, PDF), brand design guidelines, production-ready code repositories, and complete deployment credentials.",
  },
  {
    q: "How do we get started working together?",
    a: "Start with a 15-minute introductory call or free growth audit. We evaluate your current marketing, determine if we are the right fit, and provide a clear 3-month action plan before any commitment.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="relative w-full py-16 sm:py-24 lg:py-28 bg-white">
      <Container>
        {/* 12-Column Stretch Grid: 5 Cols Left (Header + CTA) + 7 Cols Right (Accordion) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Left Column: 5 Columns */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="mb-3 sm:mb-4">
              <span className="text-xs sm:text-[13px] font-medium tracking-[0.15em] text-[#3068f9] uppercase">
                GOOD QUESTIONS
              </span>
            </div>

            <h2
              id="faq-heading"
              className="text-3xl sm:text-5xl lg:text-[56px] font-medium tracking-[-0.03em] leading-[1.05] text-[#0b1220]"
            >
              Frequently Asked Questions
            </h2>

            <div className="mt-8 sm:mt-12">
              <PillButton
                treatment="primary"
                isConsultation
                consultationLocation="faq"
                showArrow
              >
                Let&apos;s talk
              </PillButton>
            </div>
          </div>

          {/* Right Column: 7 Columns Accordion */}
          <div className="lg:col-span-7 flex flex-col divide-y divide-[#e5e8ee] border-t border-b border-[#e5e8ee]">
            {FAQS.map(({ q, a }, index) => (
              <details key={q} name="homepage-faq" open={index === 0} className="faq-item group/faq py-5 sm:py-6">
                <summary className="flex w-full cursor-pointer list-none items-center gap-3 text-left [&::-webkit-details-marker]:hidden">
                  <span
                    aria-hidden="true"
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#f5f7fa] text-[#0b1220] transition-colors duration-200 group-hover/faq:bg-[#eef3ff] group-hover/faq:text-[#3068f9]"
                  >
                    <Plus
                      className="size-4 group-open/faq:rotate-45 motion-safe:transition-transform motion-safe:duration-200"
                      strokeWidth={1.5}
                    />
                  </span>
                  <span className="text-base font-medium leading-[1.3] text-[#0b1220] transition-colors duration-200 group-hover/faq:text-[#3068f9] sm:text-lg">
                    {q}
                  </span>
                </summary>
                <p className="pt-3 pr-6 pl-11 text-sm leading-relaxed text-[#5b6475] sm:pt-4 sm:pr-10 sm:text-base">
                  {a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
