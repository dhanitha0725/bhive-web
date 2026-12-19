"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Bend, supportsHtmlInCanvas } from "@/components/canvasui/Bend";
import { useReducedMotion } from "@/components/motion/preference";
import { setActiveScrollRoot } from "@/components/motion/scroll-root";

const emptySubscribe = () => () => {};

// Routes whose page scroll uses the Bend cube-face effect.
const BEND_ROUTES = new Set(["/"]);

export function SiteFrame({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const pathname = usePathname();
  // False during SSR/hydration and in browsers without HTML-in-Canvas, so those
  // keep the normal document scroll with no layout shift on first paint.
  const supported = useSyncExternalStore(emptySubscribe, supportsHtmlInCanvas, () => false);
  const reducedMotion = useReducedMotion();
  const bendActive = supported && !reducedMotion && BEND_ROUTES.has(pathname ?? "/");

  useEffect(() => {
    if (!bendActive) {
      setActiveScrollRoot(null);
      return;
    }
    // Bend can swap its scroll element (e.g. WebGL unavailable -> fallback),
    // so keep the registered root in sync with whatever is mounted.
    const sync = () => {
      setActiveScrollRoot(document.querySelector<HTMLElement>("[data-bend-scroll]"));
    };
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      setActiveScrollRoot(null);
    };
  }, [bendActive]);

  if (!bendActive) {
    return (
      <>
        <main id="main-content" className="flex min-h-[60vh] flex-col">
          {children}
        </main>
        {footer}
      </>
    );
  }

  return (
    <Bend
      className="h-[100svh] w-full bg-white"
      direction="in"
      angle={80}
      zone={240}
      rounding={150}
      fade={0.2}
      blur={0.3}
      momentum={0.35}
      top
      bottom
      tilt={0.5}
      tumble={0.5}
      perspective={700}
      ease={240}
      startAfter="[data-home-hero]"
      smoothing={0.1}
    >
      <div data-bend-content="">
        <main id="main-content" className="flex min-h-[60vh] flex-col">
          {children}
        </main>
        {footer}
      </div>
    </Bend>
  );
}
