// Copied from Kinetic UI by scripts/sync-kinetic-ui.mjs. Do not edit by hand.
"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { useMessages } from "../messages";

/**
 * Button Component - Accessible button control
 *
 * Built with ShadCN/UI patterns for composability and accessibility.
 *
 * Research-backed implementation synthesizing:
 * - ShadCN/UI: Composition patterns with asChild, class-variance-authority for variants
 * - CLAUDE.md UI Fundamentals: Perfect icon alignment with flex and proper spacing
 * - 44px default height (Apple 44pt); 32px compact for dense tables and toolbars; smooth 240ms transitions
 * - GitHub Primer: Focus ring with 2px offset, hover feedback for discoverability
 * - Shopify Polaris: Clear hierarchy with primary/secondary/tertiary variants
 * - WCAG 2.2: 4.5:1 contrast ratio, keyboard navigable, proper focus indicators
 *
 * @example Basic usage
 * ```tsx
 * <Button>Click me</Button>
 * ```
 *
 * @example With icons (CLAUDE.md compliant spacing)
 * ```tsx
 * <Button leadingIcon={<Plus />}>Add Item</Button>
 * <Button trailingIcon={<ChevronRight />}>Continue</Button>
 * ```
 *
 * @example ShadCN/UI composition pattern
 * ```tsx
 * <Button asChild>
 *   <Link href="/profile">View Profile</Link>
 * </Button>
 * ```
 *
 * @example Loading state
 * ```tsx
 * <Button loading={isSubmitting}>Submit Form</Button>
 * ```
 *
 * @example Icon-only button (requires aria-label)
 * ```tsx
 * <Button iconOnly={<Plus />} aria-label="Add new item" />
 * ```
 */

const buttonVariants = cva("ds-button", {
  variants: {
    variant: {
      primary: "ds-button--primary",
      secondary: "ds-button--secondary",
      tertiary: "ds-button--tertiary",
      destructive: "ds-button--destructive",
    },
    size: {
      sm: "ds-button--sm",    // 32px - WCAG compliant
      md: "ds-button--md",    // 44px - Standard control height
      lg: "ds-button--lg",    // 48px - Touch optimized
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /**
   * ShadCN/UI Feature: Render as a different element
   * Enables composition patterns while maintaining button styles
   */
  asChild?: boolean;

  /**
   * Loading state with accessible spinner
   * Button maintains dimensions and announces loading to screen readers
   */
  loading?: boolean;

  /**
   * Icon displayed before button text
   * Icons are automatically center-aligned with text content
   */
  leadingIcon?: React.ReactNode;

  /**
   * Icon displayed after button text
   * Icons are automatically center-aligned with text content
   */
  trailingIcon?: React.ReactNode;

  /**
   * Icon-only button content
   * REQUIRES aria-label for accessibility compliance
   */
  iconOnly?: React.ReactNode;
}

/** Helper type for button variant values */
export type ButtonVariant = NonNullable<ButtonProps['variant']>;

/** Helper type for button size values */
export type ButtonSize = NonNullable<ButtonProps['size']>;

/**
 * Button Component with ShadCN/UI Foundation
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    className,
    variant,
    size,
    loading = false,
    asChild = false,
    leadingIcon,
    trailingIcon,
    iconOnly,
    children,
    disabled,
    type = "button",
    ...props
  }, ref) => {
    const { t } = useMessages();
    const Comp = asChild ? Slot : "button";
    const isDisabled = disabled || loading;

    // Development warnings for accessibility
    if (import.meta.env.DEV) {
      if (iconOnly && !props["aria-label"]) {
        console.warn(
          "Button: Icon-only buttons require aria-label for accessibility. " +
          "Example: <Button iconOnly={<Plus />} aria-label=\"Add new item\" />"
        );
      }

      if (!children && !iconOnly && !leadingIcon && !trailingIcon && !props["aria-label"]) {
        console.warn(
          "Button: Button must have accessible content. " +
          "Provide children, iconOnly, or aria-label."
        );
      }

      if (iconOnly && (leadingIcon || trailingIcon || children)) {
        console.warn(
          "Button: iconOnly should not be used with children, leadingIcon, or trailingIcon."
        );
      }

      if (asChild && (leadingIcon || trailingIcon || iconOnly)) {
        console.warn(
          "Button: Icons cannot be used with asChild. " +
          "Add icons directly to your child element instead."
        );
      }
    }

    // When using asChild, render only the child element with button styles
    if (asChild) {
      return (
        <Comp
          className={cn(buttonVariants({ variant, size }), className)}
          ref={ref}
          {...props}
        >
          {children}
        </Comp>
      );
    }

    // Standard button rendering
    return (
      <Comp
        className={cn(
          buttonVariants({ variant, size }),
          {
            'ds-button--has-leading-icon': Boolean(leadingIcon),
            'ds-button--has-trailing-icon': Boolean(trailingIcon),
            'ds-button--icon-only': Boolean(iconOnly),
          },
          className
        )}
        ref={ref}
        disabled={isDisabled}
        type={type}
        aria-busy={loading ? "true" : undefined}
        aria-disabled={isDisabled ? "true" : undefined}
        {...props}
      >
        {/* Loading spinner with proper accessibility */}
        {loading && (
          <>
            <span
              className="sr-only"
              role="status"
              aria-live="assertive"
              aria-atomic="true"
            >
              {t('button.loading')}
            </span>
            <span
              className="ds-button__loading-spinner"
              aria-hidden="true"
              role="presentation"
            />
          </>
        )}

        {/* Button content */}
        <span className={cn("ds-button__content", { "ds-button__content--hidden": loading })}>
          {/* Icon-only button pattern */}
          {iconOnly && (
            <span className="ds-button__icon ds-button__icon--only" aria-hidden="true">
              {iconOnly}
            </span>
          )}

          {/* Standard button with text and optional icons */}
          {!iconOnly && (
            <>
              {/* Leading icon with proper spacing */}
              {leadingIcon && (
                <span className="ds-button__icon ds-button__icon--leading" aria-hidden="true">
                  {leadingIcon}
                </span>
              )}

              {/* Button text content */}
              {children && <span className="ds-button__text">{children}</span>}

              {/* Trailing icon with proper spacing */}
              {trailingIcon && (
                <span className="ds-button__icon ds-button__icon--trailing" aria-hidden="true">
                  {trailingIcon}
                </span>
              )}
            </>
          )}
        </span>
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
