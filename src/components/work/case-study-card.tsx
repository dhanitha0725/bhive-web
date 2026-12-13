"use client";

/* eslint-disable @next/next/no-img-element */
import { siteConfig } from "@/config/site";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { getCaseStudyImage } from "@/lib/case-studies";

interface CaseStudyCardProps {
  item: CaseStudy;
  index?: number;
  onOpen: () => void;
  className?: string;
}

export function CaseStudyCard({ item, index = 0, onOpen, className = "" }: CaseStudyCardProps) {
  return (
    <article className={`h-full ${className}`}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`View the ${item.client} case study`}
        className="group flex h-full w-full flex-col bg-white text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3068f9]"
      >
        {/* Visual preview */}
        <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#f5f7fa]">
          <img
            src={getCaseStudyImage(item, index)}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.02]"
          />
        </div>

        {/* Industry */}
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#3068f9]">
            {item.industry}
            {(siteConfig.proofIsDemo || item.isDemo) && " · Concept"}
          </span>
        </div>

        {/* Client */}
        <h3 className="text-xl font-medium tracking-tight text-[#0b1220] transition-colors duration-200 group-hover:text-[#3068f9] sm:text-2xl">
          {item.client}
        </h3>

        {/* Story */}
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-[#5b6475]">{item.challenge}</p>

        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#0b4cc4]">
          View case study <ArrowUpRight className="size-4" />
        </span>
      </button>
    </article>
  );
}
