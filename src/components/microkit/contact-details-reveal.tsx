"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackCtaClick } from "@/lib/analytics";

interface ContactDetailsRevealProps {
  href: string;
  children: ReactNode;
  detail: string;
  trackingLocation: string;
}

export function ContactDetailsReveal({ href, children, detail, trackingLocation }: ContactDetailsRevealProps) {
  return (
    <Link
      href={href}
      onClick={() => trackCtaClick(trackingLocation)}
      className="action-pill group inline-flex h-13 items-center gap-2.5 rounded-full bg-primary px-6 text-[15px] font-medium text-white transition-colors duration-200 ease-out hover:bg-primary-focus focus-visible:bg-primary-focus focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none sm:h-[60px] sm:px-8"
    >
      <span
        aria-hidden="true"
        className="size-2 shrink-0 rounded-full bg-white motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-y-0.5 motion-safe:group-focus-visible:translate-y-0.5"
      />
      <span className="grid gap-0.5">
        <span className="leading-5 motion-safe:translate-y-2 motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-y-0 motion-safe:group-focus-visible:translate-y-0">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="whitespace-nowrap text-xs leading-3.5 text-white motion-safe:translate-y-2 motion-safe:opacity-0 motion-safe:transition-[transform,opacity] motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:translate-y-0 motion-safe:group-hover:opacity-100 motion-safe:group-focus-visible:translate-y-0 motion-safe:group-focus-visible:opacity-100"
        >
          {detail}
        </span>
      </span>
    </Link>
  );
}
