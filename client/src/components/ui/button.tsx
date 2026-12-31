import * as React from "react";
import {
  Button as KineticButton,
  buttonVariants as kineticButtonVariants,
  type ButtonSize,
  type ButtonVariant,
} from "@/signature/components/ui/Button/Button";
import { cn } from "@/lib/utils";

/**
 * The site's button is Kinetic UI Signature's, copied in at build time. This file only keeps the names the pages
 * already use (`default`, `outline`, `ghost`, `icon`) and maps them across.
 */
type Variant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";
type Size = "default" | "sm" | "lg" | "icon" | "icon-sm" | "icon-lg";

const VARIANTS: Record<Exclude<Variant, "link">, ButtonVariant> = {
  default: "primary",
  destructive: "destructive",
  outline: "secondary",
  secondary: "secondary",
  ghost: "tertiary",
};

const SIZES: Record<Size, { size: ButtonSize; className?: string }> = {
  default: { size: "md" },
  sm: { size: "sm" },
  lg: { size: "lg" },
  icon: { size: "md", className: "size-11 p-0" },
  "icon-sm": { size: "sm", className: "size-9 p-0" },
  "icon-lg": { size: "lg", className: "size-12 p-0" },
};

const LINK =
  "inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline";

interface VariantOptions {
  variant?: Variant | null;
  size?: Size | null;
  className?: string;
}

function buttonVariants({ variant, size, className }: VariantOptions = {}) {
  if (variant === "link") return cn(LINK, className);
  const mapped = SIZES[size ?? "default"];
  return cn(
    kineticButtonVariants({
      variant: VARIANTS[variant ?? "default"],
      size: mapped.size,
    }),
    mapped.className,
    className
  );
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  type,
  ...props
}: React.ComponentProps<"button"> & VariantOptions & { asChild?: boolean }) {
  const mapped = SIZES[size ?? "default"];

  return (
    <KineticButton
      data-slot="button"
      data-variant={variant ?? "default"}
      variant={variant === "link" ? "tertiary" : VARIANTS[variant ?? "default"]}
      size={mapped.size}
      asChild={asChild}
      // A bare <button> in a form submits it, and pages here rely on that.
      type={type ?? "submit"}
      className={cn(
        variant === "link" && "ds-button--link",
        mapped.className,
        className
      )}
      {...props}
    />
  );
}

export { Button, buttonVariants };
