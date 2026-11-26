"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { ConsultationDialog } from "@/components/dialogs/consultation-dialog";
import { trackCtaClick } from "@/lib/analytics";

export type ConsultationType = "growth-audit" | "consultation";

export interface ConsultationOptions {
  type?: ConsultationType;
  title?: string;
  subtitle?: string;
}

interface ConsultationContextType {
  isOpen: boolean;
  options: ConsultationOptions;
  openConsultation: (
    locationOrEvent?: string | React.MouseEvent<HTMLElement>,
    trigger?: HTMLElement | null,
    options?: ConsultationOptions
  ) => void;
  closeConsultation: () => void;
}

const ConsultationContext = createContext<ConsultationContextType | undefined>(
  undefined
);

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<ConsultationOptions>({ type: "growth-audit" });

  const openConsultation = (
    locationOrEvent?: string | React.MouseEvent<HTMLElement>,
    trigger?: HTMLElement | null,
    opts?: ConsultationOptions
  ) => {
    let loc = "unspecified";

    if (typeof locationOrEvent === "string") {
      loc = locationOrEvent;
    } else if (
      locationOrEvent &&
      typeof locationOrEvent === "object" &&
      "currentTarget" in locationOrEvent
    ) {
      // The native dialog restores focus to the element that was focused when
      // showModal() ran, so no manual trigger bookkeeping is needed.
      trigger = (locationOrEvent.currentTarget as HTMLElement) || trigger;
    }

    // Determine type from opts or loc
    const detectedType: ConsultationType =
      opts?.type ||
      (loc.toLowerCase().includes("audit") ? "growth-audit" : "consultation");

    setOptions({
      type: detectedType,
      title: opts?.title,
      subtitle: opts?.subtitle,
    });

    trackCtaClick(loc);
    setIsOpen(true);
  };

  const closeConsultation = () => {
    setIsOpen(false);
  };

  return (
    <MotionConfig reducedMotion="user">
      <ConsultationContext.Provider
        value={{ isOpen, options, openConsultation, closeConsultation }}
      >
        {children}
        <ConsultationDialog open={isOpen} onClose={closeConsultation} options={options} />
      </ConsultationContext.Provider>
    </MotionConfig>
  );
}

export function useConsultation() {
  const context = useContext(ConsultationContext);
  if (!context) {
    throw new Error(
      "useConsultation must be used within a ConsultationProvider"
    );
  }
  return context;
}
