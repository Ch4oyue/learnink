import * as React from "react";
import { cn } from "@/lib/utils";

// Native <label>: HeroUI's Label renders React Aria's <span>, which silently
// drops htmlFor, so clicking a field label never reached its control.
const Label = React.forwardRef<
  HTMLLabelElement,
  React.ComponentPropsWithoutRef<"label">
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn(
      "label text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70",
      className,
    )}
    {...props}
  />
));
Label.displayName = "Label";
export { Label };
