import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { getWhatsAppUrl, siteConfig, type LeadType } from "@/config/site";

const titles: Record<LeadType, string> = {
  "growth-audit": "Request a free growth audit",
  consultation: "Request a free growth consultation",
};

export function Contact4({ type }: { type?: LeadType }) {
  if (type) {
    return (
      <section aria-labelledby="inquiry-title" className="mx-auto max-w-xl rounded-2xl bg-[#f5f7fa] p-6 sm:p-9">
        <h2 id="inquiry-title" className="mb-5 text-2xl font-medium tracking-tight text-[#0b1220]">
          {titles[type]}
        </h2>
        <LeadForm type={type} />
      </section>
    );
  }

  const number = siteConfig.whatsappNumber;
  const phone = number ? `+${number}` : undefined;
  const displayPhone = phone?.replace(/^(\+94)(\d{2})(\d{3})(\d{4})$/, "$1 $2 $3 $4");
  const methods = [
    { label: "Email", detail: siteConfig.contactEmail, href: `mailto:${siteConfig.contactEmail}`, icon: Mail },
    { label: "WhatsApp", detail: displayPhone, href: getWhatsAppUrl(), icon: MessageCircle },
    { label: "Mobile", detail: displayPhone, href: phone ? `tel:${phone}` : undefined, icon: Phone },
  ];

  return (
    <ul aria-label="Contact methods" className="mx-auto max-w-2xl divide-y divide-[#e5e8ee] border-y border-[#e5e8ee]">
      {methods.map(({ label, detail, href, icon: Icon }) =>
        href ? (
          <li key={label}>
            <a
              href={href}
              referrerPolicy={label === "WhatsApp" ? "no-referrer" : undefined}
              className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 px-2 py-5 transition-colors hover:bg-[#f5f7fa] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#0b4cc4] sm:gap-5 sm:px-4"
            >
              <span className="grid size-10 place-items-center rounded-lg bg-[#eef3ff] text-[#0b4cc4]">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm font-medium text-[#38445a]">{label}</span>
                <span className="break-words text-base font-semibold text-[#0b1220] sm:text-lg">{detail}</span>
              </span>
              <ArrowUpRight aria-hidden="true" className="size-4 text-[#5b6475] group-hover:text-[#0b4cc4]" />
            </a>
          </li>
        ) : null,
      )}
    </ul>
  );
}
