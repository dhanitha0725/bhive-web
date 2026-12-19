"use client";

import { motionPreview } from "@/components/motion/preference";
import { useEffect, useRef, useState, createContext, useContext, type MouseEvent, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";
import { trackCtaClick } from "@/lib/analytics";
import { ConsultationDialog } from "@/components/dialogs/consultation-dialog";

export type ConsultationType = "growth-audit" | "consultation";
export interface ConsultationOptions {
  type?: ConsultationType;
  title?: string;
  subtitle?: string;
}

type ConsultationContextType = {
  openConsultation: (
    locationOrEvent?: string | MouseEvent<HTMLElement>,
    trigger?: HTMLElement | null,
    options?: ConsultationOptions,
  ) => void;
};

const ConsultationContext = createContext<ConsultationContextType | undefined>(undefined);

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const [request, setRequest] = useState<ConsultationOptions | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!motionPreview) return;
    document.documentElement.dataset.motionPreview = "";
    return () => {
      delete document.documentElement.dataset.motionPreview;
    };
  }, []);

  const openConsultation: ConsultationContextType["openConsultation"] = (locationOrEvent, trigger, options) => {
    const location = typeof locationOrEvent === "string" ? locationOrEvent : "unspecified";
    const type = options?.type ?? (location.toLowerCase().includes("audit") ? "growth-audit" : "consultation");
    trackCtaClick(location);
    const eventTrigger = typeof locationOrEvent === "object" ? locationOrEvent.currentTarget : null;
    triggerRef.current = trigger ?? eventTrigger;
    setRequest({ ...options, type });
  };

  function closeConsultation() {
    setRequest(null);
    triggerRef.current?.focus({ preventScroll: true });
    triggerRef.current = null;
  }

  return (
    <MotionConfig reducedMotion={motionPreview ? "never" : "user"}>
      <ConsultationContext.Provider value={{ openConsultation }}>
        {children}
        <ConsultationDialog request={request} onClose={closeConsultation} />
      </ConsultationContext.Provider>
    </MotionConfig>
  );
}

export function useConsultation() {
  const context = useContext(ConsultationContext);
  if (!context) throw new Error("useConsultation must be used within a ConsultationProvider");
  return context;
}
