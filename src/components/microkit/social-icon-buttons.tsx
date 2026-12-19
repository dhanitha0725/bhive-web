"use client";

import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { siteConfig } from "@/config/site";

const socialIcons = {
  facebook: FaFacebookF,
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
};

function SocialButtonBorder({ side }: { side?: "left" | "right" }) {
  const gradientId = useId();
  const fillGradientId = `${gradientId}-fill`;
  const path = side === "left" ? "M10.6 2.14A17.5 17.5 0 0 0 10.6 33.86" : "M25.4 2.14A17.5 17.5 0 0 1 25.4 33.86";

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full overflow-visible text-primary"
      viewBox="0 0 36 36"
    >
      <circle
        className="fill-none stroke-hairline transition-[stroke] duration-[400ms] group-hover:stroke-current group-focus-visible:stroke-current motion-reduce:transition-none"
        cx="18"
        cy="18"
        r="17.5"
      />
      {side && (
        <g key={side} className="[animation:social-neighbor-in_.4s_ease-out] motion-reduce:animate-none">
          <defs>
            <linearGradient id={gradientId} x1="0" y1="2.14" x2="0" y2="33.86" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="currentColor" stopOpacity="0" />
              <stop offset=".5" stopColor="currentColor" stopOpacity=".86" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
            <radialGradient id={fillGradientId} cx={side === "left" ? "0" : "36"} cy="18" r="25" gradientUnits="userSpaceOnUse">
              <stop offset="0" stopColor="currentColor" stopOpacity=".14" />
              <stop offset=".82" stopColor="currentColor" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="18" cy="18" r="17" fill={`url(#${fillGradientId})`} />
          <path d={path} fill="none" stroke={`url(#${gradientId})`} strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}

export function SocialIconButtons({ whatsAppUrl }: { whatsAppUrl?: string }) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const links = [
    ...siteConfig.social,
    ...(whatsAppUrl ? [{ id: "whatsapp", label: "WhatsApp", href: whatsAppUrl } as const] : []),
  ];

  return (
    <div role="group" aria-label="Social links" className="flex flex-wrap items-center gap-2.5">
      <style>{"@keyframes social-neighbor-in { from { opacity: 0; } }"}</style>
      {links.map((link, index) => {
        const Icon = socialIcons[link.id];
        const side = index === activeIndex - 1 ? "right" : activeIndex >= 0 && index === activeIndex + 1 ? "left" : undefined;

        return (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.id === "whatsapp" ? "Message BHive on WhatsApp" : `BHive on ${link.label}`}
            title={link.label}
            className="group relative grid size-11 place-items-center overflow-hidden rounded-full bg-canvas text-ink transition-shadow duration-[450ms] hover:shadow-[0_0_14px_color-mix(in_srgb,var(--color-primary)_30%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary motion-reduce:transition-none"
            onMouseEnter={() => setActiveIndex(index)}
            onMouseLeave={() => setActiveIndex(-1)}
            onFocus={() => setActiveIndex(index)}
            onBlur={() => setActiveIndex(-1)}
          >
            <SocialButtonBorder side={side} />
            <Icon
              aria-hidden="true"
              className="size-[18px] transition-transform duration-[450ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:-translate-y-[260%] group-focus-visible:-translate-y-[260%] motion-reduce:transition-none"
            />
            <ArrowRight
              aria-hidden="true"
              className="absolute size-[17px] translate-y-[260%] text-primary transition-transform duration-[450ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
              strokeWidth={1.9}
            />
          </a>
        );
      })}
    </div>
  );
}
