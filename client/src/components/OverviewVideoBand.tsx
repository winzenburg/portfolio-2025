import { cn } from "@/lib/utils";
import { Eyebrow, Section, SectionTitle } from "@/components/Section";

type OverviewVideoBandProps = {
  /** Compact for homepage; full for consulting. */
  variant?: "compact" | "full";
  labelledBy: string;
  className?: string;
};

/**
 * Restrained Illustrated Studio overview clip. Native controls, no autoplay.
 */
export default function OverviewVideoBand({
  variant = "full",
  labelledBy,
  className,
}: OverviewVideoBandProps) {
  const compact = variant === "compact";

  return (
    <Section
      tone={compact ? "plain" : "slate"}
      compact={compact}
      labelledBy={labelledBy}
      className={className}
    >
      <div
        className={cn(
          "mx-auto",
          compact ? "max-w-3xl" : "max-w-4xl",
        )}
      >
        <Eyebrow className="mb-4">40-second overview</Eyebrow>
        <SectionTitle id={labelledBy} className={compact ? "text-2xl md:text-3xl" : undefined}>
          {compact
            ? "How the work usually starts."
            : "A short look at how engagements start."}
        </SectionTitle>
        <div
          className={cn(
            "mt-6 overflow-hidden rounded-sm border border-border bg-primary",
            compact ? "mt-5" : "mt-8",
          )}
        >
          <video
            className="aspect-video w-full bg-primary"
            controls
            playsInline
            preload="metadata"
            poster="/images/winzenburg-overview-poster-2026-12.webp"
          >
            <source
              src="/videos/winzenburg-overview.mp4"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </Section>
  );
}
