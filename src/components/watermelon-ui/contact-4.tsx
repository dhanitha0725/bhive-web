import { Mail, MapPin, Phone } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { siteConfig } from "@/config/site";

export function Contact4({ isAudit }: { isAudit: boolean }) {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
      <div className="max-w-md">
        <h2 className="text-3xl font-medium leading-[1.1] tracking-[-0.03em] text-[#0b1220] sm:text-4xl">
          Let’s talk about your business.
        </h2>
        <p className="mt-5 text-base leading-relaxed text-[#5b6475]">
          Share what you’re working on and where you would like help. We’ll start with your goals and find the right next step.
        </p>
        <div className="mt-8 flex flex-col gap-5 border-t border-[#e5e8ee] pt-8">
          <a href={`mailto:${siteConfig.contactEmail}`} className="flex items-center gap-3 text-sm text-[#0b1220] hover:text-[#3068f9]">
            <Mail aria-hidden="true" className="size-5 text-[#3068f9]" />
            {siteConfig.contactEmail}
          </a>
          <p className="flex items-center gap-3 text-sm text-[#0b1220]">
            <Phone aria-hidden="true" className="size-5 text-[#3068f9]" />
            {siteConfig.whatsappDisplayNumber}
          </p>
          <p className="flex items-center gap-3 text-sm text-[#0b1220]">
            <MapPin aria-hidden="true" className="size-5 text-[#3068f9]" />
            Colombo, Sri Lanka
          </p>
        </div>
      </div>
      <div className="rounded-2xl bg-[#f5f7fa] p-6 sm:p-8 lg:p-10">
        <h2 className="text-2xl font-medium tracking-[-0.02em] text-[#0b1220]">
          {isAudit ? "Request a growth audit" : "Send us a message"}
        </h2>
        <p className="mb-7 mt-2 text-sm leading-relaxed text-[#5b6475]">Tell us a little about your business and what you need.</p>
        <LeadForm isAudit={isAudit} />
      </div>
    </div>
  );
}
