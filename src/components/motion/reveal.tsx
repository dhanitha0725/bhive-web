"use client";

import { motionPreference } from "@/components/motion/preference";

import * as React from "react";
import { useEffect, useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Stagger delay in ms (keeps the same staggered look, runs on the compositor). */
  delay?: number;
  /** Vertical travel distance in px. */
  y?: number;
  as?: "div" | "article" | "h2";
  id?: string;
};

export function Reveal({ children, className = "", delay = 0, y = 14, as: Tag = "div", id }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !window.IntersectionObserver || motionPreference().matches) return;
    // Leave server-rendered content and restored scroll positions alone.
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        el.dataset.reveal = "enter";
        observer.disconnect();
      }
    });
    const finish = (event?: Event) => {
      if (event?.type === "animationend" && event.target !== el) return;
      observer.disconnect();
      delete el.dataset.reveal;
    };
    el.addEventListener("focusin", finish, { once: true });
    el.addEventListener("animationend", finish);
    el.dataset.reveal = "waiting";
    observer.observe(el);
    return () => {
      finish();
      el.removeEventListener("focusin", finish);
      el.removeEventListener("animationend", finish);
    };
  }, []);

  return (
    <Tag
      ref={(node) => {
        ref.current = node;
      }}
      id={id}
      className={className}
      style={{ "--reveal-delay": Math.min(delay, 140) + "ms", "--reveal-y": y + "px" } as React.CSSProperties}
    >
      {children}
    </Tag>
  );
}
