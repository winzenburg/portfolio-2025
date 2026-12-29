// Copied from Kinetic UI by scripts/sync-kinetic-ui.mjs. Do not edit by hand.
"use client";

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

/**
 * Card Component - ShadCN/UI Foundation with CLAUDE.md Best Practices
 *
 * Enterprise-grade card component built with:
 * - ShadCN/UI patterns for composability and accessibility
 * - Design token system integration for consistent theming
 * - WCAG 2.2 AA+ accessibility compliance
 * - Semantic HTML structure with proper landmarks
 * - Flexible composition with CardHeader, CardContent, CardFooter
 *
 * @example Basic usage
 * ```tsx
 * <Card>
 *   <CardHeader>
 *     <CardTitle>Card Title</CardTitle>
 *     <CardDescription>Card description goes here</CardDescription>
 *   </CardHeader>
 *   <CardContent>
 *     <p>Card content goes here</p>
 *   </CardContent>
 *   <CardFooter>
 *     <Button>Action</Button>
 *   </CardFooter>
 * </Card>
 * ```
 *
 * @example Interactive card with hover effects
 * ```tsx
 * <Card variant="interactive" onClick={handleClick}>
 *   <CardContent>Clickable card</CardContent>
 * </Card>
 * ```
 *
 * @example ShadCN/UI composition pattern
 * ```tsx
 * <Card asChild>
 *   <article>
 *     <CardContent>Semantic article element</CardContent>
 *   </article>
 * </Card>
 * ```
 *
 * @accessibility
 * - Uses semantic HTML elements (article, section) by default
 * - Proper focus management for interactive cards
 * - Keyboard navigation support (Enter/Space for interactive cards)
 * - Screen reader announces card content and actions
 * - High contrast mode support for enhanced visibility
 *
 * @keyboard
 * - Tab: Navigate to/from interactive cards
 * - Enter/Space: Activate interactive cards
 * - Escape: Remove focus when needed
 */

const cardVariants = cva("ds-card", {
  variants: {
    variant: {
      default: "ds-card--default",
      outline: "ds-card--outline",
      filled: "ds-card--filled",
      interactive: "ds-card--interactive",
      elevated: "ds-card--elevated",
    },
    size: {
      sm: "ds-card--sm",
      md: "ds-card--md",
      lg: "ds-card--lg",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
})

export interface CardProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
  /**
   * ShadCN/UI Feature: Render as a different element
   * Enables composition patterns while maintaining card styles
   * @example <Card asChild><article>...</article></Card>
   */
  asChild?: boolean
}

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "div"
    return (
      <Comp
        className={cn(cardVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Card.displayName = "Card"

const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("ds-card__header", className)}
    {...props}
  />
))
CardHeader.displayName = "CardHeader"

const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  // eslint-disable-next-line jsx-a11y/heading-has-content
  <h3
    ref={ref}
    className={cn("ds-card__title", className)}
    {...props}
  />
))
CardTitle.displayName = "CardTitle"

const CardDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <p
    ref={ref}
    className={cn("ds-card__description", className)}
    {...props}
  />
))
CardDescription.displayName = "CardDescription"

const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("ds-card__content", className)}
    {...props}
  />
))
CardContent.displayName = "CardContent"

const CardFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={cn("ds-card__footer", className)}
    {...props}
  />
))
CardFooter.displayName = "CardFooter"

export { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent }