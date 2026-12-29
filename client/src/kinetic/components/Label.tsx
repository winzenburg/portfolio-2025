// Copied from Kinetic UI by scripts/sync-kinetic-ui.mjs. Do not edit by hand.
"use client";

import * as React from 'react';
import * as LabelPrimitive from '@radix-ui/react-label';
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useMessages } from "../messages";

const labelVariants = cva("ds-label", {
  variants: {
    state: {
      default: "",
      required: "ds-label--required",
      disabled: "ds-label--disabled",
    },
  },
  defaultVariants: {
    state: "default",
  },
});

export interface LabelProps
  extends React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>,
    VariantProps<typeof labelVariants> {
  /**
   * Whether the associated form field is required
   * Adds a visual indicator (asterisk) for required fields
   */
  required?: boolean;
  /**
   * Whether the associated form field is disabled
   * Reduces opacity to indicate non-interactive state
   */
  disabled?: boolean;
}

/**
 * Label component - Accessible label for form controls
 *
 * Built with Radix UI primitives for proper form field associations.
 *
 * Research-backed implementation synthesizing:
 * - Radix UI: Proper label/control association with clicking behavior
 * - WCAG 2.2: Labels must be programmatically determinable (3.3.2)
 * - Material Design 3: 14px labels with medium weight, 8px spacing
 * - GitHub Primer: Required indicator, disabled state styling
 * - Shopify Polaris: Labels always visible (never use placeholder-only)
 *
 * @example
 * ```tsx
 * // Basic label
 * <Label htmlFor="email">Email</Label>
 * <Input id="email" type="email" />
 *
 * // Required field
 * <Label htmlFor="name" required>Full Name</Label>
 * <Input id="name" required />
 *
 * // Disabled field
 * <Label htmlFor="readonly" disabled>Read-only Field</Label>
 * <Input id="readonly" disabled value="Cannot edit" />
 * ```
 */
export const Label = React.forwardRef<
  React.ElementRef<typeof LabelPrimitive.Root>,
  LabelProps
>(({ className, children, required, disabled, ...props }, ref) => {
  const { t } = useMessages();
  // Build className with support for compound states (both required and disabled)
  const classes = cn(
    "ds-label",
    required && "ds-label--required",
    disabled && "ds-label--disabled",
    className
  );

  return (
    <LabelPrimitive.Root
      ref={ref}
      className={classes}
      {...props}
    >
      {children}
      {required && <span className="ds-label__required-indicator" aria-label={t('label.required')}>*</span>}
    </LabelPrimitive.Root>
  );
});

Label.displayName = 'Label';
