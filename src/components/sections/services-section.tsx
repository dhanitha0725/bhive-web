import Image from "next/image";
import { Container } from "@/components/ui/container";
import { ServiceReveal } from "@/components/sections/service-reveal";
import { client } from "@/sanity/client";
import { getImageSrcAndSrcSet } from "@/sanity/image";
import { SERVICES_QUERY } from "@/sanity/queries";
import type { SanityImageSource } from "@sanity/image-url";

type Service = {
  _id: string;
  name: string | null;
  description: string | null;
  image: SanityImageSource | null;
};

export async function ServicesSection() {
  const services = await client.fetch<Service[]>(SERVICES_QUERY, {}, { useCdn: false }).catch(() => []);
  const visibleServices = services.filter((service) => service.name);

  if (visibleServices.length === 0) return null;

  return (
    <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-24 lg:py-28">
      <Container>
        <h2 className="max-w-4xl text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-[#0b1220] sm:text-5xl lg:text-6xl">
          Everything your business needs to attract and close customers
        </h2>
        <div className="mt-12 sm:mt-16">
          {visibleServices.map((service, index) => {
            const image = service.image ? getImageSrcAndSrcSet(service.image) : null;
            return (
              <ServiceReveal key={service._id} className="grid items-center gap-7 py-12 sm:gap-12 sm:py-20 md:grid-cols-2 lg:gap-20">
                {image && (
                  <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f5f7fa] ${index % 2 ? "md:order-2" : ""}`}>
                    <Image src={image.url} alt="" fill sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
                <div className={image ? "max-w-xl" : "max-w-xl md:col-span-2"}>
                  <h3 className="text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-[#0b1220] sm:text-5xl lg:text-6xl">
                    {service.name}
                  </h3>
                  {service.description && (
                    <p className="mt-5 text-base leading-relaxed text-[#5b6475] sm:mt-7 sm:text-lg">
                      {service.description}
                    </p>
                  )}
                </div>
              </ServiceReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
