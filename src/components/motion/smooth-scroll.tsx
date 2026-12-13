"use client";

import { motionPreference } from "@/components/motion/preference";

import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const preference = motionPreference();
    let cleanup: (() => void) | undefined;
    let generation = 0;

    async function syncMotion() {
      const current = ++generation;
      cleanup?.();
      cleanup = undefined;
      if (preference.matches) return;
      const { default: Lenis } = await import("lenis");
      if (current !== generation) return;

      const lenis = new Lenis({
        duration: 0.9,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        // Keep touch scrolling native (1:1 finger tracking). Smoothing touch
        // input fights the browser compositor and feels laggy on mobile.
        syncTouch: false,
        touchMultiplier: 1.5,
        wheelMultiplier: 1.0,
        anchors: false,
      });

      let rafId: number;
      const raf = (time: number) => {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      // Handle in-page hash links smoothly
      const handleAnchorClick = (e: MouseEvent) => {
        const target = e.target as HTMLElement | null;
        const anchor = target?.closest("a");
        if (!anchor) return;

        const href = anchor.getAttribute("href");
        if (href && href.startsWith("#") && href.length > 1) {
          const el = document.querySelector<HTMLElement>(href);
          if (el) {
            e.preventDefault();
            lenis.scrollTo(el, { offset: -80, duration: 0.75 });
          }
        }
      };

      document.addEventListener("click", handleAnchorClick);

      cleanup = () => {
        cancelAnimationFrame(rafId);
        document.removeEventListener("click", handleAnchorClick);
        lenis.destroy();
      };
    }

    void syncMotion();
    preference.addEventListener("change", syncMotion);
    return () => {
      generation++;
      preference.removeEventListener("change", syncMotion);
      cleanup?.();
    };
  }, []);

  return null;
}
