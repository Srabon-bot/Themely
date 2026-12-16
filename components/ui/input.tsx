import * as React from "react";
import { cn } from "cn";

/* shadcn Input, restyled to Themely tokens (docs/06 §5): h-9,
   rounded-control, input-border, accent border + halo on focus.
   16px text on mobile prevents iOS input zoom; 14px ≥sm. */
function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-9 w-full min-w-0 rounded-control border border-input-border bg-surface px-2.5 text-base text-ink transition-[border-color,box-shadow,background-color] duration-150 file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-ink placeholder:text-ink-muted hover:border-input-border-hover focus-visible:border-accent focus-visible:shadow-input-focus disabled:pointer-events-none disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:opacity-50 aria-invalid:border-danger aria-invalid:shadow-none aria-invalid:focus-visible:border-danger aria-invalid:focus-visible:shadow-none md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
