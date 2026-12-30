// Copied from Kinetic UI by scripts/sync-kinetic-ui.mjs. Do not edit by hand.
"use client";

import * as React from 'react';
import { cn } from "@/lib/utils";

export interface VisuallyHiddenProps extends React.HTMLAttributes<HTMLSpanElement> {
  /**
   * Content to hide visually but keep available for screen readers
   */
  children: React.ReactNode;
  /**
   * Element type to render
   * @default 'span'
   */
  as?: React.ElementType;
}

/**
 * VisuallyHidden component - Hides content visually while keeping it accessible to screen readers
 *
 * Essential accessibility utility for providing context to assistive technologies.
 *
 * Research-backed implementation synthesizing:
 * - WebAIM: Screen reader only text patterns for enhanced accessibility
 * - WCAG 2.2: Technique C7 - Using CSS to hide content visually
 * - Material Design 3: sr-only utility for icon-only buttons
 * - GitHub Primer: Screen reader text for navigation landmarks
 * - Bootstrap: .visually-hidden class patterns
 *
 * @example
 * ```tsx
 * // Icon-only button with accessible label
 * <button>
 *   <CloseIcon />
 *   <VisuallyHidden>Close dialog</VisuallyHidden>
 * </button>
 *
 * // Loading state announcement
 * <div>
 *   <Spinner />
 *   <VisuallyHidden>Loading…</VisuallyHidden>
 * </div>
 *
 * // Form field additional context
 * <label>
 *   Phone <VisuallyHidden>, with area code</VisuallyHidden>
 * </label>
 * ```
 */
export const VisuallyHidden = React.forwardRef<HTMLElement, VisuallyHiddenProps>(
  ({ as: Component = 'span', className, children, ...props }, ref) => (
    <Component
      ref={ref}
      className={cn("ds-visually-hidden", className)}
      {...props}
    >
      {children}
    </Component>
  )
);

VisuallyHidden.displayName = 'VisuallyHidden';
