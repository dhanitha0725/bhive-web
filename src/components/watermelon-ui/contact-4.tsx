import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { LeadForm } from "@/components/forms/lead-form";
import { siteConfig, type LeadType } from "@/config/site";

const titles: Record<LeadType, string> = {
  "growth-audit": "Request a free growth audit",
  consultation: "Request a free growth consultation",
  "general-contact": "Send us a message",
};

const inquiryLinks = [
  { type: "growth-audit", label: "Free audit", href: "/contact?type=growth-audit" },
  { type: "consultation", label: "Free consultation", href: "/contact?type=consultation" },
  { type: "general-contact", label: "General inquiry", href: "/contact" },
] as const;

export function Contact4({ type }: { type: LeadType }) {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
      <div className="max-w-md">
        <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#0b1220] sm:text-4xl">
          Let’s talk about your business.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-[#5b6475]">
          Share what you’re working on and where you would like help. We’ll start with your goals and find the right
          next step.
        </p>
        <div className="mt-8 flex flex-col gap-5 border-t border-[#e5e8ee] pt-8">
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="flex items-center gap-3 text-sm text-[#0b1220] hover:text-[#3068f9]"
          >
            <Mail aria-hidden="true" className="size-5 text-[#3068f9]" />
            {siteConfig.contactEmail}
          </a>
          {siteConfig.whatsappNumber && (
            <p className="flex items-center gap-3 text-sm text-[#0b1220]">
              <Phone aria-hidden="true" className="size-5 text-[#3068f9]" />+{siteConfig.whatsappNumber}
            </p>
          )}
          <p className="flex items-center gap-3 text-sm text-[#0b1220]">
            <MapPin aria-hidden="true" className="size-5 text-[#3068f9]" />
            Colombo, Sri Lanka
          </p>
        </div>
      </div>
      <div className="rounded-2xl bg-[#f5f7fa] p-6 sm:p-8 lg:p-10">
        <nav aria-label="Inquiry type" className="mb-6 flex flex-wrap gap-2">
          {inquiryLinks.map((inquiry) => (
            <Link
              key={inquiry.type}
              href={inquiry.href}
              scroll={false}
              aria-current={type === inquiry.type ? "page" : undefined}
              className="rounded-full border border-[#d7dfea] bg-white px-3 py-2 text-sm font-medium text-[#38445a] hover:border-[#0b4cc4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0b4cc4] aria-[current=page]:border-[#0b4cc4] aria-[current=page]:bg-[#0b4cc4] aria-[current=page]:text-white"
            >
              {inquiry.label}
            </Link>
          ))}
        </nav>
        <h2 className="mb-4 text-2xl font-medium tracking-[-0.02em] text-[#0b1220]">{titles[type]}</h2>
        <LeadForm type={type} />
      </div>
    </div>
  );
}
