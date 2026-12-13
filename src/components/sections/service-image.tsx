import Image from "next/image";
import type { SanityImageSource } from "@sanity/image-url";
import { getImageSrcAndSrcSet } from "@/sanity/image";

const artwork = new Set(["business-strategy", "brand-identity", "marketing-strategy", "website", "content-social"]);

export function serviceImageUrl(slug: string | null, image: SanityImageSource | null) {
  if (slug && artwork.has(slug)) return `/images/editorial/${slug}.webp`;
  return image ? getImageSrcAndSrcSet(image)?.url : null;
}

export function ServiceImage({ src, index }: { src: string; index: number }) {
  return (
    <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f5f7fa] ${index % 2 ? "md:order-2" : ""}`}>
      <Image
        src={src}
        alt=""
        fill
        loading={index === 0 ? "eager" : "lazy"}
        unoptimized={src.startsWith("https://cdn.sanity.io/")}
        sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
        className="object-cover"
      />
    </div>
  );
}
