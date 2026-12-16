"use client";

import * as React from "react";
import { cn } from "cn";
import { Switch as SwitchPrimitive } from "radix-ui";

/* shadcn Switch (Radix), sized to the design spec: 40×24 track,
   18px thumb, accent when on (docs/06 §5). Radix emits
   data-state, not data-checked — variants must use
   data-[state=checked]: (QA-12: checked styles never matched). */
function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default";
}) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border transition-colors duration-150 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-invalid:border-danger data-[size=default]:h-6 data-[size=default]:w-10 data-[size=sm]:h-5 data-[size=sm]:w-8 data-[state=checked]:border-accent data-[state=checked]:bg-accent data-[state=unchecked]:border-input-border data-[state=unchecked]:bg-surface-subtle data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className="pointer-events-none block rounded-full border border-black/15 bg-white shadow-md transition-transform duration-150 group-data-[size=default]/switch:size-[18px] group-data-[size=sm]/switch:size-4 group-data-[size=default]/switch:group-data-[state=checked]/switch:translate-x-[17px] group-data-[size=sm]/switch:group-data-[state=checked]/switch:translate-x-3 group-data-[size=default]/switch:group-data-[state=unchecked]/switch:translate-x-[3px] group-data-[size=sm]/switch:group-data-[state=unchecked]/switch:translate-x-[3px] motion-reduce:transition-none"
      />
    </SwitchPrimitive.Root>
  );
}

export { Switch };
