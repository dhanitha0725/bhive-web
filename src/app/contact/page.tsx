import { Container } from "@/components/ui/container";
import { Contact4 } from "@/components/watermelon-ui/contact-4";
import { createMetadata } from "@/seo/metadata";

export const metadata = createMetadata({
  title: "Contact BHive",
  description: "Get in touch with BHive about your business, brand, marketing, or website.",
  path: "/contact",
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const inquiryType = type === "growth-audit" || type === "consultation" ? type : undefined;

  return (
    <div className="w-full bg-white text-[#0b1220]">
      <section className="pb-12 pt-32 sm:pb-16 sm:pt-40 lg:pt-44">
        <Container>
          <div className="mx-auto flex max-w-[800px] flex-col items-center text-center">
            <span className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#3068f9] sm:mb-4 sm:text-[13px]">
              Contact BHive
            </span>
            <h1 className="text-4xl font-medium leading-[1.08] tracking-[-0.035em] sm:text-6xl lg:text-[72px]">
              {inquiryType ? "Let’s talk about your business." : "Get in touch"}
            </h1>
            <p className="mt-4 max-w-[620px] text-base leading-[1.6] text-[#5b6475] sm:mt-5 sm:text-lg">
              {inquiryType
                ? "Tell us what you’re working on and where you’d like help."
                : "Email us, send a WhatsApp message, or give us a call."}
            </p>
          </div>
        </Container>
      </section>
      <section className="pb-24 sm:pb-32">
        <Container>
          <Contact4 type={inquiryType} />
        </Container>
      </section>
    </div>
  );
}
