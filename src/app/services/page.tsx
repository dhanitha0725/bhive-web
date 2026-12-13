import { Container } from "@/components/ui/container";
import { createMetadata } from "@/seo/metadata";
import { client } from "@/sanity/client";
import { ServiceImage, serviceImageUrl } from "@/components/sections/service-image";
import { SERVICES_QUERY } from "@/sanity/queries";
import type { SanityImageSource } from "@sanity/image-url";

export const metadata = createMetadata({
  title: "Marketing Services for Sri Lankan Businesses",
  description: "Explore BHive's strategy, brand, marketing, website, and content services.",
  path: "/services",
});

type ServiceItem = {
  _id: string;
  slug: string | null;
  name: string | null;
  description: string | null;
  image: SanityImageSource | null;
};

export default async function ServicesPage() {
  const services = await client.fetch<ServiceItem[]>(SERVICES_QUERY, {}, { useCdn: false }).catch(() => []);

  return (
    <div className="bg-white text-[#0b1220]">
      <Container>
        <header className="max-w-4xl pb-10 pt-32 sm:pb-16 sm:pt-40">
          <h1 className="text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-6xl lg:text-7xl">
            Services built to work together.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5b6475] sm:text-lg">
            Strategy, brand, marketing and digital execution for every stage of your business.
          </p>
        </header>
        <div className="pb-20 sm:pb-28">
          {services
            .filter((service) => service.name && service.slug)
            .map((service, index) => {
              const image = serviceImageUrl(service.slug, service.image);
              return (
                <section
                  key={service._id}
                  id={service.slug!}
                  className="grid scroll-mt-24 items-center gap-7 border-t border-[#e5e8ee] py-12 sm:gap-12 sm:py-20 md:grid-cols-2 lg:gap-20"
                >
                  {image && <ServiceImage src={image} index={index} />}
                  <div className="max-w-xl">
                    <h2 className="text-3xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
                      {service.name}
                    </h2>
                    {service.description && (
                      <p className="mt-5 text-base leading-relaxed text-[#5b6475] sm:mt-7 sm:text-lg">
                        {service.description}
                      </p>
                    )}
                  </div>
                </section>
              );
            })}
        </div>
      </Container>
    </div>
  );
}
