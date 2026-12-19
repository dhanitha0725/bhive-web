import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function PricingSlideLink({ children, className, ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "group inline-flex h-12 cursor-pointer items-center justify-center rounded-full border border-hairline bg-canvas px-5 text-[14.5px] font-medium text-ink transition-colors duration-200 hover:border-primary/35 hover:bg-navy-50/65 focus-visible:border-primary/35 focus-visible:bg-navy-50/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none lg:h-[54px] lg:px-6 lg:text-[15px]",
        className,
      )}
    >
      <span className="inline-flex items-center gap-2 overflow-hidden">
        <span
          aria-hidden="true"
          className="flex size-4 shrink-0 -translate-x-[150%] items-center justify-center text-primary transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none"
        >
          <ArrowRight size={16} strokeWidth={2.25} />
        </span>
        <span className="-translate-x-3 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0 motion-reduce:transition-none">
          {children}
        </span>
      </span>
    </button>
  );
}
