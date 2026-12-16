import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

/*
 * shadcn Badge, restyled to Themely status tokens (docs/06 §5).
 * Warning/success variants pair tint + text + (caller dot icon),
 * never color alone.
 */
const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-danger [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-accent text-white [a]:hover:bg-accent-hover",
        secondary:
          "bg-surface-subtle text-ink-secondary [a]:hover:bg-surface-hover",
        warning:
          "border-warning-border bg-warning-bg text-warning-text [a]:hover:bg-warning-bg/80",
        success:
          "border-success-bg bg-success-bg text-success-strong [a]:hover:bg-success-bg/80",
        destructive:
          "border-danger-border bg-danger-bg text-danger-strong [a]:hover:bg-danger-bg/80",
        outline:
          "border-border bg-surface text-ink [a]:hover:bg-surface-subtle",
        ghost: "hover:bg-surface-subtle hover:text-ink",
        link: "text-accent underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span";

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
