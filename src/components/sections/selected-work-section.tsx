"use client";

/* eslint-disable @next/next/no-img-element */
import { useId, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/components/motion/preference";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ExpandedCaseStudy } from "@/components/work/expanded-case-study";
import { caseStudies as fallbackCaseStudies, type CaseStudy } from "@/content/case-studies";
import { getCaseStudyImage } from "@/lib/case-studies";

export function SelectedWorkSection({ caseStudies }: { caseStudies?: CaseStudy[] } = {}) {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const instanceId = useId();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const reducedMotion = useReducedMotion();
  const items = (caseStudies?.length ? caseStudies : fallbackCaseStudies).filter((item) => item.published).slice(0, 3);

  if (!items.length) return null;

  return (
    <section id="work" className="w-full bg-white py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#3068f9]">Case studies</p>
            <h2 className="text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-[#0b1220] sm:text-5xl lg:text-[60px]">
              Selected work
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5b6475] sm:text-lg">
              {siteConfig.proofIsDemo
                ? "Explore concept projects across industries, from the initial brief to the proposed approach."
                : "Explore the business brief and the work behind each project."}
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#3068f9] hover:text-[#1f55e0] sm:text-base"
          >
            View all case studies <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="grid gap-10 md:grid-cols-3 md:gap-6 lg:gap-10">
          {items.map((item, index) => {
            return (
              <motion.button
                key={item.slug}
                type="button"
                layoutId={reducedMotion ? undefined : `${instanceId}-${item.slug}`}
                onClick={(event) => {
                  triggerRef.current = event.currentTarget;
                  setActiveStudy(item);
                }}
                aria-label={`View the ${item.client} case study`}
                className="group flex h-full w-full flex-col bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3068f9]"
              >
                <motion.div
                  layoutId={reducedMotion ? undefined : `${instanceId}-${item.slug}-image`}
                  className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#f5f7fa]"
                >
                  <img
                    src={getCaseStudyImage(item, index)}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]"
                  />
                </motion.div>
                <div className="flex flex-1 flex-col pt-5">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3068f9]">
                    {item.industry}
                    {item.isDemo && " · Concept"}
                  </p>
                  <motion.h3
                    layoutId={reducedMotion ? undefined : `${instanceId}-${item.slug}-title`}
                    className="mt-2 text-xl font-medium tracking-tight text-[#0b1220]"
                  >
                    {item.client}
                  </motion.h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#5b6475]">{item.challenge}</p>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-[#0b1220] group-hover:text-[#3068f9]">
                    View case study <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </Container>
      <ExpandedCaseStudy
        imageIndex={Math.max(
          0,
          items.findIndex((item) => item.slug === activeStudy?.slug),
        )}
        triggerRef={triggerRef}
        study={activeStudy}
        onClose={() => setActiveStudy(null)}
        layoutId={activeStudy && !reducedMotion ? `${instanceId}-${activeStudy.slug}` : undefined}
      />
    </section>
  );
}
