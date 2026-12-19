import Image from "next/image";
import { LeadForm } from "@/components/forms/lead-form";
import { InquiryChatPreview } from "@/components/forms/inquiry-chat-preview";
import type { LeadType } from "@/config/site";

const inquiries = {
  "growth-audit": {
    title: "Request a free growth audit",
    description: "Tell us what you’d like reviewed, from your website to your social channels.",
    image: "/growth-audit-editorial.webp",
    alt: "Shop owner reviewing a report at her store counter",
  },
  consultation: {
    title: "Request a free growth consultation",
    description: "Tell us what you’re building and where you could use some guidance.",
    image: "/growth-consultation-editorial.webp",
    alt: "Founder sketching a product idea in his workspace",
  },
};

export function InquiryPanel({
  type,
  titleId,
  descriptionId,
  title,
  description,
  onPrivacyNavigate,
  showChatPreview = false,
}: {
  type: LeadType;
  titleId: string;
  descriptionId?: string;
  title?: string;
  description?: string;
  onPrivacyNavigate?: () => void;
  showChatPreview?: boolean;
}) {
  const inquiry = inquiries[type];
  const Heading = descriptionId ? "h2" : "h1";

  const heading = (
    <>
      <Heading id={titleId} className={`heading-2 max-w-md text-ink ${showChatPreview ? "md:pr-10" : "md:pr-8"}`}>
        {title ?? inquiry.title}
      </Heading>
      <p id={descriptionId} className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        {description ?? inquiry.description}
      </p>
    </>
  );
  const form = <LeadForm type={type} onPrivacyNavigate={onPrivacyNavigate} showSteps={showChatPreview} />;

  if (showChatPreview) {
    return (
      <div className="grid gap-x-2 bg-white p-2 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:grid-rows-[auto_1fr]">
        <InquiryChatPreview key={type} type={type} />
        <div className="px-4 pt-4 sm:px-7 sm:pt-7 md:col-start-2 md:row-start-1 lg:px-9 lg:pt-9">{heading}</div>
        <div className="px-4 pt-4 pb-4 sm:px-7 sm:pt-6 sm:pb-7 md:col-start-2 md:row-start-2 lg:px-9 lg:pb-9">
          {form}
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-2 bg-surface-pearl p-2 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <div className="relative h-[clamp(7.5rem,25dvh,13rem)] overflow-hidden rounded-xl bg-border md:h-auto">
        <Image src={inquiry.image} alt={inquiry.alt} fill unoptimized className="object-cover object-center" />
      </div>
      <div className="flex min-w-0 flex-col justify-center rounded-xl bg-white p-4 sm:p-7 lg:p-9">
        {heading}
        <div className="mt-4 sm:mt-6">{form}</div>
      </div>
    </div>
  );
}
