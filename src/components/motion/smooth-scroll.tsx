"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { motionPreference } from "@/components/motion/preference";
import { getActiveScrollRoot, subscribeScrollRoot } from "@/components/motion/scroll-root";

import { useEffect, useRef } from "react";

const NON_SCROLL_KEY_TARGETS =
  'input, textarea, select, [contenteditable=""], [contenteditable="true"], [role="dialog"], [data-lenis-prevent]';
const ACTIVATABLE_TARGETS = "button, [role='button'], summary";
const OVERLAY_TARGETS = '[role="dialog"], [data-lenis-prevent], [data-radix-popper-content-wrapper]';

// When Bend owns the page scroll, the document itself cannot scroll. Route
// keyboard scrolling and wheel events over fixed chrome (e.g. the header) to
// the Bend scroll container so every input method keeps working.
function bindScrollContainer(root: HTMLElement, getLenis: () => Lenis | null) {
  const maxScroll = () => Math.max(root.scrollHeight - root.clientHeight, 0);
  const currentScroll = () => getLenis()?.targetScroll ?? root.scrollTop;
  const scrollTo = (top: number) => {
    const target = Math.min(Math.max(top, 0), maxScroll());
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(target, { programmatic: false, lerp: 0.075 });
    } else {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      root.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const target = event.target instanceof Element ? event.target : null;
    if (target?.closest(NON_SCROLL_KEY_TARGETS) || target?.closest(ACTIVATABLE_TARGETS)) return;

    const page = Math.max(root.clientHeight * 0.9, 1);
    const from = currentScroll();
    let next: number | null = null;
    switch (event.key) {
      case "ArrowDown":
        next = from + 48;
        break;
      case "ArrowUp":
        next = from - 48;
        break;
      case "PageDown":
        next = from + page;
        break;
      case "PageUp":
        next = from - page;
        break;
      case " ":
      case "Spacebar":
        next = from + (event.shiftKey ? -page : page);
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = maxScroll();
        break;
      default:
        return;
    }
    event.preventDefault();
    scrollTo(next);
  };

  const onWheel = (event: WheelEvent) => {
    if (event.defaultPrevented || event.ctrlKey) return;
    const target = event.target instanceof Node ? event.target : null;
    if (target && root.contains(target)) return;
    if (event.target instanceof Element && event.target.closest(OVERLAY_TARGETS)) return;
    if (!event.deltaY) return;

    // Leave other independently scrollable regions (portals, nested panes) alone.
    let el = event.target instanceof Element ? event.target : null;
    while (el && el !== document.body && el !== root) {
      const style = getComputedStyle(el);
      if (/(auto|scroll|overlay)/.test(style.overflowY) && el.scrollHeight > el.clientHeight) return;
      el = el.parentElement;
    }

    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? root.clientHeight : 1;
    event.preventDefault();
    scrollTo(currentScroll() + event.deltaY * unit);
  };

  window.addEventListener("keydown", onKeyDown);
  window.addEventListener("wheel", onWheel, { passive: false });
  return () => {
    window.removeEventListener("keydown", onKeyDown);
    window.removeEventListener("wheel", onWheel);
  };
}

export function SmoothScroll() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // Scroll to a hash target after route transitions (e.g. /about -> /#services).
  // Next's native hash scroll cannot reach content inside Bend's internal
  // scroll container, so resolve the target against the active scroll root.
  useEffect(() => {
    let cancelled = false;
    let frame = 0;
    let attempts = 0;

    const run = () => {
      if (cancelled) return;
      const rawHash = window.location.hash.slice(1);
      if (!rawHash) return;

      const target = document.getElementById(decodeURIComponent(rawHash));
      const root = getActiveScrollRoot();
      // Wait until the new route has mounted and SiteFrame has registered Bend's root.
      const rootPending = !root && document.querySelector("[data-bend-scroll]") !== null;
      if (!target || rootPending) {
        if (attempts++ < 120) frame = requestAnimationFrame(run);
        return;
      }

      const headerOffset = 80;
      const max = root
        ? root.scrollHeight - root.clientHeight
        : document.documentElement.scrollHeight - window.innerHeight;
      const rawTop = root
        ? target.getBoundingClientRect().top - root.getBoundingClientRect().top + root.scrollTop - headerOffset
        : target.getBoundingClientRect().top + window.scrollY - headerOffset;
      const top = Math.min(Math.max(rawTop, 0), Math.max(max, 0));
      const lenis = lenisRef.current;

      if (lenis) {
        lenis.scrollTo(top, { duration: 0.95 });
      } else if (root) {
        root.scrollTo({ top, behavior: "smooth" });
      } else {
        window.scrollTo({ top, behavior: "smooth" });
      }
    };

    // Wait a frame so the new route's layout has committed.
    frame = requestAnimationFrame(run);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    const preference = motionPreference();
    let cleanup: (() => void) | undefined;
    let generation = 0;

    async function syncMotion() {
      const current = ++generation;
      cleanup?.();
      cleanup = undefined;

      // When Bend owns the page scroll, its inner container is the scroller.
      const root = getActiveScrollRoot();
      let lenis: Lenis | null = null;
      let cleanupLenis: (() => void) | undefined;
      const cleanupRoot = root ? bindScrollContainer(root, () => lenis) : undefined;

      if (!preference.matches) {
        const { default: LenisCtor } = await import("lenis");
        if (current !== generation) {
          cleanupRoot?.();
          return;
        }

        const content = root?.firstElementChild;
        const scroller = root && content instanceof HTMLElement ? { wrapper: root, content } : {};

        lenis = new LenisCtor({
          ...scroller,
          lerp: 0.075,
          autoRaf: true,
          stopInertiaOnNavigate: true,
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
        lenisRef.current = lenis;

        // Handle in-page hash links smoothly
        const handleAnchorClick = (e: MouseEvent) => {
          const target = e.target as HTMLElement | null;
          const anchor = target?.closest("a");
          if (!anchor) return;

          const href = anchor.getAttribute("href");
          if (!href) return;
          let hash: string | null = null;
          if (href.startsWith("#") && href.length > 1) {
            hash = href.slice(1);
          } else if (href.startsWith(`${window.location.pathname}#`)) {
            hash = href.slice(window.location.pathname.length + 1);
          }
          if (!hash) return;

          const el = document.getElementById(decodeURIComponent(hash));
          if (el) {
            e.preventDefault();
            lenis!.scrollTo(el, { offset: -80, duration: 0.95 });
          }
        };

        document.addEventListener("click", handleAnchorClick);

        cleanupLenis = () => {
          document.removeEventListener("click", handleAnchorClick);
          if (lenisRef.current === lenis) lenisRef.current = null;
          lenis?.destroy();
          lenis = null;
        };
      }

      cleanup = () => {
        cleanupLenis?.();
        cleanupRoot?.();
      };
    }

    void syncMotion();
    preference.addEventListener("change", syncMotion);
    const unsubscribe = subscribeScrollRoot(syncMotion);
    return () => {
      generation++;
      preference.removeEventListener("change", syncMotion);
      unsubscribe();
      cleanup?.();
    };
  }, []);

  return null;
}
