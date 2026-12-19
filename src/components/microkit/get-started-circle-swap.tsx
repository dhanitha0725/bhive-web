import { ArrowRight } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export function GetStartedCircleSwap({ children, className, ...props }: ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      className={cn(
        "group relative inline-flex h-12 cursor-pointer items-center justify-center overflow-hidden rounded-full bg-primary px-12 text-[14.5px] font-medium text-white transition-colors duration-200 hover:bg-primary-focus focus-visible:bg-primary-focus focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none sm:pr-12 sm:pl-7 lg:h-[54px] lg:pl-8 lg:text-[15px]",
        className,
      )}
    >
      <span>{children}</span>
      <span
        aria-hidden="true"
        className="absolute top-1/2 right-4 size-3.5 -translate-y-1/2 rounded-full bg-white transition-transform duration-[420ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-10 group-focus-visible:translate-x-10 motion-reduce:transition-none"
      />
      <span
        aria-hidden="true"
        className="absolute top-1/2 right-2 grid size-[30px] -translate-x-6 -translate-y-1/2 place-items-center opacity-0 [transition:opacity_.18s_ease,transform_.42s_cubic-bezier(.16,1,.3,1)] group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
      >
        <ArrowRight size={19} strokeWidth={2.4} />
      </span>
    </button>
  );
}
