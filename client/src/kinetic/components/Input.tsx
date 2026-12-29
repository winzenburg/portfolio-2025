// Copied from Kinetic UI by scripts/sync-kinetic-ui.mjs. Do not edit by hand.
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const inputVariants = cva("ds-input", {
  variants: {
    size: {
      sm: "ds-input--sm",
      md: "ds-input--md",
      lg: "ds-input--lg",
    },
    state: {
      default: "",
      invalid: "ds-input--invalid",
    },
  },
  defaultVariants: {
    size: "md",
    state: "default",
  },
});

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    VariantProps<typeof inputVariants> {
  /**
   * Invalid state (validation failed)
   * Shows error styling and sets aria-invalid
   */
  invalid?: boolean;
}

/**
 * Input component - Basic text input field
 *
 * Built with native HTML input element with design system styling.
 *
 * Research-backed implementation synthesizing:
 * - 44px default height (matches Button md), 16px horizontal padding, smooth transitions
 * - GitHub Primer: Focus ring with 2px offset, hover feedback for discoverability
 * - Shopify Polaris: Invalid state with error color, disabled at 60% opacity
 * - Apple HIG: Clear visual affordances, proper spacing for touch targets
 * - WCAG 2.2: 4.5:1 contrast ratio, keyboard navigable, proper focus indicators
 *
 * @example
 * ```tsx
 * // Basic input
 * <Input type="text" placeholder="Enter text" />
 *
 * // With label (use Label component)
 * <div>
 *   <Label htmlFor="email">Email</Label>
 *   <Input id="email" type="email" placeholder="you@example.com" />
 * </div>
 *
 * // Size variants
 * <Input size="sm" placeholder="Small" />
 * <Input size="md" placeholder="Medium" />
 * <Input size="lg" placeholder="Large" />
 *
 * // Invalid state
 * <Input invalid aria-describedby="email-error" />
 *
 * // With value
 * <Input value={value} onChange={(e) => setValue(e.target.value)} />
 * ```
 */
export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', size, state, invalid, 'aria-invalid': ariaInvalid, ...props }, ref) => {
    // A form marks a field with aria-invalid, so that turns the border red just as `invalid` does.
    const isInvalid = invalid || ariaInvalid === true || ariaInvalid === 'true';
    return (
      <input
        type={type}
        ref={ref}
        className={cn(inputVariants({ size, state: isInvalid ? 'invalid' : state }), className)}
        aria-invalid={isInvalid ? 'true' : ariaInvalid}
        {...props}
      />
    );
  }
);

Input.displayName = 'Input';
