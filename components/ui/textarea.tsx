import * as React from "react";
import { cn } from "cn";

/* shadcn Textarea, restyled to Themely tokens (docs/07 §5). */
function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex min-h-20 w-full rounded-control border border-input-border bg-surface px-2.5 py-2 text-base leading-relaxed text-ink transition-[border-color,box-shadow,background-color] duration-150 placeholder:text-ink-muted hover:border-input-border-hover focus-visible:border-accent focus-visible:shadow-input-focus disabled:cursor-not-allowed disabled:bg-surface-subtle disabled:opacity-50 aria-invalid:border-danger aria-invalid:shadow-none aria-invalid:focus-visible:border-danger aria-invalid:focus-visible:shadow-none md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
