import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * `band` is the one deep section a page may close on. It re-reads the same
 * roles in a softer blue (see `.site-band`), so nothing inside it needs its
 * own colors.
 */
type SectionTone = "plain" | "muted" | "slate" | "cream" | "band";

const TONE_CLASSES: Record<SectionTone, string> = {
  plain: "",
  muted: "bg-muted",
  slate: "bg-muted",
  cream: "bg-muted",
  band: "site-band relative z-10",
};

interface SectionProps {
  children: ReactNode;
  id?: string;
  /** id of the heading that names this section, for screen readers. */
  labelledBy?: string;
  tone?: SectionTone;
  /** Narrower vertical rhythm for quieter, supporting sections. */
  compact?: boolean;
  className?: string;
}

export function Section({
  children,
  id,
  labelledBy,
  tone = "plain",
  compact = false,
  className,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={tone}
      className={cn(
        compact ? "py-16 md:py-20" : "py-20 md:py-28",
        TONE_CLASSES[tone],
        id ? "scroll-mt-24" : "",
        className
      )}
    >
      <div className="container relative">{children}</div>
    </section>
  );
}

interface EyebrowProps {
  children: ReactNode;
  className?: string;
}

/** Small label above a heading, in the quiet second color. */
export function Eyebrow({ children, className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-bold uppercase tracking-[0.1em]",
        "text-clay",
        className
      )}
    >
      <span aria-hidden="true" className="h-px w-6 shrink-0 bg-clay-mark" />
      {children}
    </p>
  );
}

interface SectionTitleProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function SectionTitle({ id, children, className }: SectionTitleProps) {
  return (
    <h2
      id={id}
      className={cn(
        "text-pretty text-3xl font-medium leading-tight tracking-[-0.025em] md:text-4xl",
        "text-foreground",
        className
      )}
    >
      {children}
    </h2>
  );
}

interface SectionHeadingProps {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  /** Content pinned to the right of the heading on large screens. */
  trailing?: ReactNode;
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  lede,
  trailing,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 md:mb-16", className)}>
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          {eyebrow ? <Eyebrow className="mb-4">{eyebrow}</Eyebrow> : null}
          <SectionTitle id={id}>{title}</SectionTitle>
        </div>
        {trailing ? <div className="shrink-0">{trailing}</div> : null}
      </div>
      {lede ? (
        <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground">
          {lede}
        </p>
      ) : null}
    </div>
  );
}
