import Image from "next/image";
import Link from "next/link";
import { getWhatsAppInquiryMessage, getWhatsAppUrl, siteConfig, whatsappInquiries, type LeadType } from "@/config/site";
import { normalizePhoneNumber } from "@/lib/phone";

export function LeadForm({
  type,
  onPrivacyNavigate,
  showSteps = false,
}: {
  type: LeadType;
  onPrivacyNavigate?: () => void;
  showSteps?: boolean;
}) {
  const { details, followUp } = whatsappInquiries[type];
  const url = getWhatsAppUrl(getWhatsAppInquiryMessage(type));
  const number = siteConfig.whatsappNumber;
  const displayPhone = number ? normalizePhoneNumber(`+${number}`).formatted : undefined;

  if (!url) {
    return (
      <p className="text-sm leading-relaxed text-[#5b6475]">
        WhatsApp is currently unavailable. You can{" "}
        <a className="underline" href={`mailto:${siteConfig.contactEmail}`}>
          email BHive
        </a>
        .
      </p>
    );
  }

  const instructions = (
    <>
      <p className="text-sm font-semibold text-[#0b1220]">What to share in WhatsApp</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-[#38445a] marker:text-[#0b4cc4]">
        {details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
    </>
  );

  return (
    <div className={showSteps ? "flex flex-col gap-4" : "space-y-5"}>
      {showSteps ? (
        <ol className="order-last space-y-4 rounded-xl bg-surface-pearl p-4 sm:p-5 md:order-none">
          <li className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="grid size-6 shrink-0 place-items-center rounded-full bg-navy-50 text-xs font-semibold text-navy-700"
            >
              1
            </span>
            <div>{instructions}</div>
          </li>
          <li className="flex items-start gap-3">
            <span
              aria-hidden="true"
              className="grid size-6 shrink-0 place-items-center rounded-full bg-navy-50 text-xs font-semibold text-navy-700"
            >
              2
            </span>
            <div>
              <p className="text-sm font-semibold text-ink">What happens after you send it</p>
              <p className="mt-1 text-sm leading-relaxed text-[#38445a]">{followUp}</p>
            </div>
          </li>
        </ol>
      ) : (
        <>
          <div className="rounded-xl bg-[#f5f7fa] px-4 py-4 sm:px-5">{instructions}</div>
          <p className="text-sm leading-relaxed text-[#38445a]">{followUp}</p>
        </>
      )}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <a
          aria-label="Chat on WhatsApp"
          href={url}
          referrerPolicy="no-referrer"
          className="inline-flex max-w-full rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b4cc4]"
        >
          <Image src="/WhatsAppButtonGreenLarge.svg" alt="Chat on WhatsApp" width={207} height={48} unoptimized />
        </a>
        <span className="text-sm font-medium text-[#38445a] tabular-nums">{displayPhone}</span>
      </div>
      <p className="text-xs leading-relaxed text-[#5b6475]">
        Fill in the prompts in WhatsApp, then tap Send.{" "}
        <Link href="/privacy" onNavigate={onPrivacyNavigate} className="underline">
          Privacy policy
        </Link>
      </p>
    </div>
  );
}
