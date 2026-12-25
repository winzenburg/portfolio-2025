// Copied from Kinetic UI by scripts/sync-kinetic-ui.mjs. Do not edit by hand.
"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const textareaVariants = cva("ds-textarea", {
  variants: {
    size: {
      sm: "ds-textarea--sm",
      md: "ds-textarea--md",
      lg: "ds-textarea--lg",
    },
    state: {
      default: "",
      invalid: "ds-textarea--invalid",
    },
  },
  defaultVariants: {
    size: "md",
    state: "default",
  },
});

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>,
    VariantProps<typeof textareaVariants> {
  /**
   * Invalid state (validation failed)
   * Shows error styling and sets aria-invalid
   */
  invalid?: boolean;
}

/**
 * Textarea component - Multi-line text input field
 *
 * Built with native HTML textarea element with design system styling.
 *
 * Research-backed implementation synthesizing:
 * - Material Design 3: 80px min-height, 16px padding, smooth 240ms transitions
 * - GitHub Primer: Focus ring with 2px offset, hover feedback for discoverability
 * - Shopify Polaris: Invalid state with error color, disabled at 60% opacity
 * - Apple HIG: Clear visual affordances, proper spacing for touch targets
 * - WCAG 2.2: 4.5:1 contrast ratio, keyboard navigable, proper focus indicators
 *
 * @example
 * ```tsx
 * // Basic textarea
 * <Textarea placeholder="Enter your comments…" />
 *
 * // With label (use Label component)
 * <div>
 *   <Label htmlFor="bio">Bio</Label>
 *   <Textarea id="bio" placeholder="Tell us about yourself" />
 * </div>
 *
 * // Size variants
 * <Textarea size="sm" placeholder="Small" />
 * <Textarea size="md" placeholder="Medium" />
 * <Textarea size="lg" placeholder="Large" />
 *
 * // Invalid state
 * <Textarea invalid aria-describedby="notes-error" />
 *
 * // With value
 * <Textarea value={value} onChange={(e) => setValue(e.target.value)} />
 * ```
 */
export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, size, state, invalid, 'aria-invalid': ariaInvalid, ...props }, ref) => {
    // A form marks a field with aria-invalid, so that turns the border red just as `invalid` does.
    const isInvalid = invalid || ariaInvalid === true || ariaInvalid === 'true';
    return (
      <textarea
        ref={ref}
        className={cn(textareaVariants({ size, state: isInvalid ? 'invalid' : state }), className)}
        aria-invalid={isInvalid ? 'true' : ariaInvalid}
        {...props}
      />
    );
  }
);

Textarea.displayName = 'Textarea';
