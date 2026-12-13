"use client";

/* eslint-disable @next/next/no-img-element */
import { Dialog } from "radix-ui";
import type { RefObject } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/components/motion/preference";
import { X } from "lucide-react";
import type { CaseStudy } from "@/content/case-studies";
import { getCaseStudyImage } from "@/lib/case-studies";

type Props = { study: CaseStudy | null; layoutId?: string; onClose: () => void; triggerRef: RefObject<HTMLButtonElement | null>; imageIndex: number };

export function ExpandedCaseStudy({ study, layoutId, onClose, triggerRef, imageIndex }: Props) {
  const reducedMotion = useReducedMotion();
  const metrics = study?.results?.length ? study.results : study?.outcomeMetric ? [{ value: study.outcomeMetric, label: "Headline result" }] : [];
  return (
    <Dialog.Root open={!!study} onOpenChange={(open) => { if (!open) onClose(); }}>
      <AnimatePresence>
        {study && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay forceMount asChild>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] bg-[#0b1220]/60" />
            </Dialog.Overlay>
            <Dialog.Content forceMount asChild onCloseAutoFocus={(event) => { event.preventDefault(); triggerRef.current?.focus(); }}>
              <motion.div
                layoutId={layoutId}
                initial={reducedMotion ? { opacity: 0 } : undefined}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ layout: { duration: 0.4, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: 0.2 } }}
                className="fixed inset-0 z-[100] m-auto flex h-fit max-h-[90dvh] w-[calc(100%-2rem)] max-w-2xl flex-col overflow-hidden rounded-2xl bg-white text-[#0b1220] shadow-xl outline-none"
              >
                <Dialog.Close aria-label="Close case study" className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full bg-white text-[#0b1220] focus-visible:outline-2 focus-visible:outline-[#3068f9]"><X className="size-5" /></Dialog.Close>
                <motion.div layoutId={layoutId ? `${layoutId}-image` : undefined} className="relative h-48 shrink-0 overflow-hidden bg-[#f5f7fa] sm:h-64">
                  <img src={getCaseStudyImage(study, imageIndex)} alt="" className="h-full w-full object-cover" />
                </motion.div>
                <div className="overflow-y-auto p-6 sm:p-8" data-lenis-prevent>
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#3068f9]">{study.industry}</p>
                  <Dialog.Title asChild><motion.h2 layoutId={layoutId ? `${layoutId}-title` : undefined} className="mt-2 text-2xl font-medium tracking-tight sm:text-3xl">{study.client}</motion.h2></Dialog.Title>
                  <Dialog.Description className="mt-3 text-sm leading-relaxed text-[#5b6475] sm:text-base">{study.challenge}</Dialog.Description>
                  <div className="mt-7 grid gap-6 border-t border-[#e5e8ee] pt-6 sm:grid-cols-2">
                    <section><h3 className="font-medium">What we did</h3><p className="mt-2 text-sm leading-relaxed text-[#5b6475]">{study.whatWeDid}</p></section>
                    <section><h3 className="font-medium">The result</h3><p className="mt-2 text-sm leading-relaxed text-[#5b6475]">{study.result}</p></section>
                  </div>
                  {metrics.length > 0 && <dl className="mt-7 grid grid-cols-2 gap-5 border-t border-[#e5e8ee] pt-6 sm:grid-cols-3">{metrics.map((metric) => <div key={`${metric.value}-${metric.label}`}><dd className="text-xl font-medium text-[#0b1220]">{metric.value}</dd><dt className="mt-1 text-xs text-[#5b6475]">{metric.label}</dt></div>)}</dl>}
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
