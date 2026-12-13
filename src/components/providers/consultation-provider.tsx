"use client";

import { motionPreview } from "@/components/motion/preference";
import { useEffect, createContext, useContext, type MouseEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { trackCtaClick } from "@/lib/analytics";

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
    options?: ConsultationOptions
  ) => void;
};

const ConsultationContext = createContext<ConsultationContextType | undefined>(undefined);

export function ConsultationProvider({ children }: { children: ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    if (!motionPreview) return;
    document.documentElement.dataset.motionPreview = "";
    return () => {
      delete document.documentElement.dataset.motionPreview;
    };
  }, []);

  const openConsultation: ConsultationContextType["openConsultation"] = (locationOrEvent, _trigger, options) => {
    const location = typeof locationOrEvent === "string" ? locationOrEvent : "unspecified";
    const type = options?.type ?? (location.toLowerCase().includes("audit") ? "growth-audit" : "consultation");
    trackCtaClick(location);
    router.push(type === "growth-audit" ? "/contact?type=growth-audit" : "/contact");
  };

  return (
    <MotionConfig reducedMotion={motionPreview ? "never" : "user"}>
      <ConsultationContext.Provider value={{ openConsultation }}>{children}</ConsultationContext.Provider>
    </MotionConfig>
  );
}

export function useConsultation() {
  const context = useContext(ConsultationContext);
  if (!context) throw new Error("useConsultation must be used within a ConsultationProvider");
  return context;
}
