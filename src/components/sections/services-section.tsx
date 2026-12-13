import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/motion/reveal";
import { client } from "@/sanity/client";
import { ServiceImage, serviceImageUrl } from "@/components/sections/service-image";
import { SERVICES_QUERY } from "@/sanity/queries";
import type { SanityImageSource } from "@sanity/image-url";

type Service = {
  slug: string | null;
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
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-[#3068f9] sm:mb-4">Our services</p>
        <Reveal
          as="h2"
          className="max-w-4xl text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-[#0b1220] sm:text-5xl lg:text-6xl"
        >
          Everything your business needs to attract and close customers
        </Reveal>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#5b6475] sm:text-lg">
          We start with who you want to reach, then shape the brand, website, and marketing around what those customers
          need.
        </p>
        <div className="mt-10 space-y-16 sm:mt-14 sm:space-y-24">
          {visibleServices.map((service, index) => {
            const image = serviceImageUrl(service.slug, service.image);
            return (
              <Reveal
                as="article"
                key={service._id}
                className="grid items-center gap-7 sm:gap-12 md:grid-cols-2 lg:gap-20"
              >
                {image && <ServiceImage src={image} index={index} />}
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
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
