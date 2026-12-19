"use client";
/* eslint-disable @next/next/no-img-element */

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { Container } from "@/components/ui/container";
import { motion, AnimatePresence } from "framer-motion";
import { getActiveScrollRoot, subscribeScrollRoot } from "@/components/motion/scroll-root";

const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Our Work", href: "/#work" },
  { label: "Blog", href: "/insights" },
  { label: "About", href: "/about" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  // Scroll progress for the reading bar. Reads from the active scroll root so it
  // also works on routes where Bend owns the scroll instead of the document.
  useEffect(() => {
    let root: HTMLElement | null = getActiveScrollRoot();
    let target: Window | HTMLElement = root ?? window;
    let frame = 0;
    let resizeObserver: ResizeObserver | null = null;

    const update = () => {
      frame = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const max = root ? root.scrollHeight - root.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
      const top = root ? root.scrollTop : window.scrollY;
      const progress = max > 0 ? Math.min(Math.max(top / max, 0), 1) : 0;
      bar.style.transform = `scaleX(${progress})`;
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const bind = () => {
      target.removeEventListener("scroll", schedule);
      resizeObserver?.disconnect();
      root = getActiveScrollRoot();
      target = root ?? window;
      target.addEventListener("scroll", schedule, { passive: true });
      if (typeof ResizeObserver !== "undefined") {
        resizeObserver = new ResizeObserver(schedule);
        resizeObserver.observe(document.body);
        if (root?.firstElementChild instanceof Element) resizeObserver.observe(root.firstElementChild);
      }
      update();
    };

    bind();
    window.addEventListener("resize", schedule);
    const unsubscribe = subscribeScrollRoot(bind);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      target.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      resizeObserver?.disconnect();
      unsubscribe();
    };
  }, [pathname]);

  // Close the mobile panel on Escape.
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 w-full border-b border-[#e5e8ee] bg-white">
      <span ref={progressRef} aria-hidden="true" className="site-progress" />
      <Container>
        <div className="flex items-center justify-between h-16 sm:h-18 lg:h-20">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 shrink-0 transition-opacity hover:opacity-90"
            aria-label="BHive Home"
          >
            <img
              src="/images/figma/bhive-logo.png"
              alt="BHive"
              width={131}
              height={46}
              className="h-7 sm:h-8 w-auto object-contain block"
            />
          </Link>

          {/* Desktop Navigation Links: Services · Our Work · Blog · About */}
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-7 lg:gap-9">
            {navLinks.map((item) => {
              const isCurrent = pathname === item.href;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`text-[14px] lg:text-[15px] font-medium transition-colors duration-200 ease-out ${
                    isCurrent
                      ? "text-[#3068f9]"
                      : "text-[#0b1220] hover:text-[#3068f9]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Single Action Pill Button: Contact -> */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="action-pill inline-flex items-center justify-center gap-2 h-10 sm:h-11 px-5 sm:px-6 rounded-full bg-[#3068f9] hover:bg-[#1f55e0] text-white text-[14px] font-medium transition-colors duration-200 ease-out cursor-pointer whitespace-nowrap"
            >
              <span>Contact</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-panel"
              className="p-3 rounded-full text-[#0b1220] hover:bg-[#f5f7fa] transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-panel"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="md:hidden overflow-hidden border-t border-[#e5e8ee] py-4 space-y-3"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col space-y-2">
                {navLinks.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-2 py-1.5 text-[15px] font-medium text-[#0b1220] hover:text-[#3068f9] transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="pt-2">
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 h-11 rounded-full bg-[#3068f9] text-white text-[14px] font-medium"
                >
                  <span>Contact</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
