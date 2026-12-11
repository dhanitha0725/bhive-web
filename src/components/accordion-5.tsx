"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

type FaqItem = { question: string; answer: string };

export default function Accordion5({ items }: { items: FaqItem[] }) {
  return (
    <Accordion
      type="multiple"
      defaultValue={items.length ? ["item-0"] : []}
      className="w-full border-t border-[#e5e8ee]"
    >
      {items.map((item, index) => (
        <AccordionItem
          key={item.question}
          value={`item-${index}`}
          className="border-b border-[#e5e8ee] last:border-b has-[button[aria-expanded=true]]:border-[#3068f9]"
        >
          <AccordionTrigger className="py-5 text-base leading-[1.3] text-[#0b1220] hover:no-underline aria-expanded:text-[#3068f9] sm:py-6 sm:text-lg [&[aria-expanded=true]>svg]:text-[#3068f9]">
            {item.question}
          </AccordionTrigger>
          <AccordionContent className="pr-8 text-sm leading-relaxed text-[#5b6475] sm:text-base">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
