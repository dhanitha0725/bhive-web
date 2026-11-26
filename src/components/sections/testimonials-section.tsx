"use client";
/* eslint-disable @next/next/no-img-element */

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import type { TestimonialView } from "@/lib/testimonials";

const STORIES: TestimonialView[] = [
  {
    quote:
      "“B Hive completely changed how customers see our business. Every decision felt strategic instead of random marketing.”",
    author: "Ashan Fernando",
    role: "Founder - Retail Business",
    avatar: "/images/figma/hero-1.png",
  },
  {
    quote:
      "“They didn’t just build our store, they built the whole customer acquisition engine. Sales doubled in our first 90 days.”",
    author: "Dinuka Perera",
    role: "Managing Director - Tea & Spices",
    avatar: "/images/figma/hero-2.png",
  },
  {
    quote:
      "“Clear communication, zero fluff, and actual business results. The best marketing investment we made this year.”",
    author: "Kavinda Silva",
    role: "Co-Founder - Direct-to-Consumer",
    avatar: "/images/figma/hero-4.png",
  },
];

interface TestimonialsSectionProps {
  testimonials?: TestimonialView[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps = {}) {
  const displayStories = testimonials && testimonials.length > 0 ? testimonials : STORIES;

  return (
    <section className="relative w-full py-16 sm:py-24 lg:py-28 bg-white">
      <Container>
        {/* Section Header */}
        <div className="mb-12 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mb-3 sm:mb-4"
          >
            <span className="text-xs sm:text-[13px] font-medium tracking-[0.15em] text-[#3068f9] uppercase">
              CLIENT VOICES
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, ease: "easeOut", delay: 0.05 }}
            className="text-3xl sm:text-5xl lg:text-[60px] font-medium tracking-[-0.03em] leading-[1.05] text-[#0b1220]"
          >
            Our success stories
          </motion.h2>

          {siteConfig.proofIsDemo ? (
            <p className="mt-4 max-w-xl text-sm leading-[1.6] text-[#5b6475]">
              Illustrative examples used to demonstrate the layout. Verified client stories will
              replace these.
            </p>
          ) : null}
        </div>

        {/* 12-Column Stretch Grid: 3 Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {displayStories.slice(0, 3).map((story, idx) => (
            <motion.div
              key={story.id ?? `${story.author}-${idx}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.2, ease: "easeOut", delay: idx * 0.05 }}
              className="rounded-2xl bg-white border border-[#e5e8ee] p-7 sm:p-8 flex flex-col justify-between h-full min-h-[280px] transition-colors duration-200 hover:border-[#c5cbe0]"
            >
              <p className="text-base sm:text-lg text-[#0b1220] leading-relaxed">
                {story.quote}
              </p>

              <div className="mt-8 pt-6 border-t border-[#e5e8ee] flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-[#f5f7fa] shrink-0 border border-[#e5e8ee]">
                  <img
                    src={story.avatar ?? "/images/figma/hero-1.png"}
                    alt={story.author}
                    width={48}
                    height={48}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="text-[15px] font-medium text-[#0b1220]">
                    {story.author}
                  </p>
                  {story.role ? (
                    <p className="text-xs sm:text-[13px] text-[#5b6475]">{story.role}</p>
                  ) : null}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
