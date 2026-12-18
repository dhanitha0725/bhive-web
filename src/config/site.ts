// BHive Site Configuration & Navigation

const configuredWhatsAppNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "94769388060";
const whatsappNumber =
  configuredWhatsAppNumber && /^[1-9]\d{7,14}$/.test(configuredWhatsAppNumber) ? configuredWhatsAppNumber : undefined;

export const whatsappInquiries = {
  "growth-audit": {
    greeting: "Hi BHive, I'd like to request a free growth audit.",
    details: [
      "Your name",
      "Best contact number",
      "Business name and what your business does",
      "Public website, Instagram or Facebook links (optional)",
    ],
    followUp: "We’ll review your request and contact you to confirm the next steps for your audit.",
  },
  consultation: {
    greeting: "Hi BHive, I'd like to request a free consultation.",
    details: [
      "Your name",
      "Best contact number",
      "The business you’re starting or working on",
      "What you’d like help with",
      "Business or project name (if you have one)",
    ],
    followUp: "We’ll contact you to arrange a time for your free consultation.",
  },
  "general-contact": {
    greeting: "Hi BHive, I'd like to get in touch.",
    details: [
      "Your name",
      "The email address we should reply to",
      "Your question or a brief description of what you need",
    ],
    followUp: "We’ll review your message and reply to the email address you provide.",
  },
};

export type LeadType = keyof typeof whatsappInquiries;

export function getWhatsAppInquiryMessage(type: LeadType): string {
  const { greeting, details } = whatsappInquiries[type];
  return [greeting, "", ...details.map((detail) => `${detail}:`)].join("\n");
}

export const siteConfig = {
  name: "BHive",
  description: "Helping small and medium businesses in Sri Lanka get more customers with planned, practical marketing.",
  url: process.env.NEXT_PUBLIC_SITE_URL,
  contactEmail: "hello@bhive.lk", // TODO: replace with verified business email
  whatsappNumber,
  // When true: shows the case study and testimonial sections on home and /work.
  showProof: true,
  // All proof content is illustrative until owner-verified data replaces it.
  // While true, the site labels case studies and testimonials as examples.
  proofIsDemo: true,
  // TODO: replace with verified BHive social profile URLs
  social: [
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com" },
    { id: "youtube", label: "YouTube", href: "https://www.youtube.com" },
  ] as const,
} as const;

export const primaryNavigation = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export function getWhatsAppUrl(message = getWhatsAppInquiryMessage("general-contact")): string | undefined {
  if (!siteConfig.whatsappNumber) return;

  const url = new URL(`https://wa.me/${siteConfig.whatsappNumber}`);
  url.searchParams.set("text", message);
  return url.href;
}
