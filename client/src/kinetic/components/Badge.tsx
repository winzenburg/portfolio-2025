// Copied from Kinetic UI by scripts/sync-kinetic-ui.mjs. Do not edit by hand.
"use client";

import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { useMessages } from "../messages";

// Close icon
const CloseIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M9 3L3 9M3 3l6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/**
 * Badge variants using class-variance-authority (shadcn/ui pattern)
 */
const badgeVariants = cva('ds-badge', {
  variants: {
    variant: {
      neutral: 'ds-badge--neutral',
      primary: 'ds-badge--primary',
      success: 'ds-badge--success',
      warning: 'ds-badge--warning',
      error: 'ds-badge--error',
      info: 'ds-badge--info',
    },
    size: {
      sm: 'ds-badge--sm',
      md: 'ds-badge--md',
      lg: 'ds-badge--lg',
    },
    dot: {
      true: 'ds-badge--dot',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'neutral',
    size: 'md',
    dot: false,
  },
});

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /**
   * Badge content (text or number)
   * If not provided and not dot mode, badge won't render
   */
  children?: React.ReactNode;

  /**
   * Dot-only mode (no text)
   * Shows small colored dot
   * @default false
   */
  dot?: boolean;

  /**
   * Whether badge is removable
   * Shows close icon
   * @default false
   */
  removable?: boolean;

  /**
   * Callback when remove button is clicked
   */
  onRemove?: () => void;

  /**
   * Whether badge is loading
   * Shows skeleton placeholder
   * @default false
   */
  loading?: boolean;
}

/**
 * Badge Molecule Component
 *
 * Status badge for labels, counts, and notifications.
 * Built with class-variance-authority (shadcn/ui pattern) and forwardRef.
 *
 * Features:
 * - 6 semantic color variants (neutral, primary, success, warning, error, info)
 * - 3 size variants (sm, md, lg)
 * - Dot-only mode for indicators
 * - Removable with accessible close button
 * - Compact, pill-shaped design
 * - cva for variant management
 *
 * Research-backed implementation:
 * - Material Design 3: Chip/badge patterns with semantic colors
 * - GitHub Primer: Label and tag patterns for status indicators
 * - Shopify Polaris: Badge usage for highlighting status
 * - WCAG 2.2: Proper contrast ratios, keyboard support for removable badges
 * - shadcn/ui: cva pattern for type-safe variant composition
 *
 * @example
 * <Badge variant="primary">New</Badge>
 *
 * @example
 * // Removable badge
 * <Badge variant="info" removable onRemove={() => console.log('removed')}>
 *   Beta
 * </Badge>
 *
 * @example
 * // Dot indicator for status
 * <Badge dot variant="success" />
 */
export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      children,
      variant,
      size,
      dot,
      removable = false,
      onRemove,
      loading = false,
      className = '',
      ...props
    },
    ref
  ) => {
    const { t } = useMessages();

    // Don't render if no content and not dot mode and not loading
    if (!children && !dot && !loading) {
      return null;
    }

    const handleRemove = (event: React.MouseEvent) => {
      event.stopPropagation();
      onRemove?.();
    };

    // Show skeleton when loading
    if (loading) {
      return (
        <span
          ref={ref}
          className={badgeVariants({ variant, size, dot: false, className })}
          aria-busy="true"
          aria-label={t('badge.loading')}
          role="status"
          {...props}
        >
          <span className="ds-badge__skeleton" />
        </span>
      );
    }

    return (
      <span
        ref={ref}
        className={badgeVariants({ variant, size, dot, className })}
        {...props}
      >
        {!dot && <span className="ds-badge__content">{children}</span>}

        {removable && !dot && (
          <button
            type="button"
            className="ds-badge__remove"
            onClick={handleRemove}
            aria-label={t('badge.remove', { name: String(children) })}
          >
            <CloseIcon />
          </button>
        )}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export { badgeVariants };
