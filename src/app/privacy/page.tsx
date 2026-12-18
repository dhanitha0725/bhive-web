import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { createMetadata } from "@/seo/metadata";

export const metadata = createMetadata({
  title: "Privacy Policy | BHive",
  description:
    "How BHive handles information you share when you contact us.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="w-full bg-white text-[#0b1220] pt-32 sm:pt-40 pb-20 sm:pb-28">
      <Container className="max-w-3xl">
        <span className="text-xs font-medium uppercase tracking-[0.15em] text-[#3068f9]">
          Data &amp; Privacy
        </span>
        <h1 className="mt-2.5 text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-[#0b1220]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-[#5b6475]">
          Last updated: December 2026
        </p>

        <div className="mt-10 space-y-8 text-base text-[#5b6475] leading-[1.65] border-t border-[#e5e8ee] pt-8">
          <div>
            <h2 className="text-xl font-medium tracking-[-0.015em] text-[#0b1220] mb-2.5">
              1. Information We Collect
            </h2>
            <p>
              The website opens WhatsApp with blank prompts for the inquiry you selected. You enter your details in WhatsApp and review the message before sending it to BHive.
            </p>
            <p className="mt-3">
              When you send the message, BHive receives your WhatsApp number and any information you choose to include. Please keep your message focused on your business inquiry.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium tracking-[-0.015em] text-[#0b1220] mb-2.5">
              2. WhatsApp
            </h2>
            <p>
              WhatsApp handles the handoff and chat under its own <a className="underline" href="https://www.whatsapp.com/legal/privacy-policy">privacy policy</a>.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium tracking-[-0.015em] text-[#0b1220] mb-2.5">
              3. Purpose of Processing
            </h2>
            <p>
              We use your message and WhatsApp contact details to respond to your inquiry and arrange any next steps you request.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium tracking-[-0.015em] text-[#0b1220] mb-2.5">
              4. Retention
            </h2>
            <p>
              We keep inquiries for as long as needed to respond or manage an ongoing business relationship.
            </p>
          </div>

          <div id="cookies">
            <h2 className="text-xl font-medium tracking-[-0.015em] text-[#0b1220] mb-2.5">
              5. Requesting Data Deletion
            </h2>
            <p>
              You can request deletion of the inquiry information BHive holds using the contact options below.
            </p>
            <ul className="mt-3 list-disc pl-5 space-y-1.5">
              <li>
                <strong className="font-medium text-[#0b1220]">Email</strong>: Send a message to{" "}
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="text-[#3068f9] underline hover:text-[#1f55e0]"
                >
                  {siteConfig.contactEmail}
                </a>{" "}
                with the subject line &ldquo;Delete My Data&rdquo;.
              </li>
              {siteConfig.whatsappNumber && (
                <li>Send &ldquo;Please delete my data&rdquo; in your WhatsApp chat with BHive.</li>
              )}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
