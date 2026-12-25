import { cn } from "@/lib/utils";

type SampleDecisionBriefProps = {
  /** Compact home preview vs full consulting card. */
  variant?: "compact" | "full";
  className?: string;
};

const ROWS = [
  {
    label: "Outcome aimed at",
    detail:
      "Efficiency, business value, meaning less agent time per ticket",
  },
  {
    label: "Build now",
    detail: "Draft replies for a support agent to review",
  },
  {
    label: "Defer",
    detail: "Automatic sending",
  },
  {
    label: "Measure",
    detail:
      "Total handling time and corrections compared with writing replies manually",
  },
] as const;

/**
 * Illustrative Sample Decision Brief. Fictional scenario only; never presents
 * client results. Shared by Home (compact) and Consulting (full).
 */
export default function SampleDecisionBrief({
  variant = "full",
  className,
}: SampleDecisionBriefProps) {
  const compact = variant === "compact";

  return (
    <aside
      className={cn(
        "ds-card ds-card--default overflow-hidden shadow-[0_1px_0_rgba(17,34,52,0.06)]",
        className,
      )}
      aria-label="Illustrative sample decision brief"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border bg-background px-4 py-2.5 sm:px-5">
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
          Illustrative example
        </p>
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-clay">
          Sample Decision Brief
        </p>
      </div>

      <div className={cn("px-4 sm:px-5", compact ? "py-4" : "py-5")}>
        <div
          aria-hidden="true"
          className="mb-4 h-px w-16 bg-primary"
        />
        <p className="text-xs font-semibold uppercase tracking-[0.1em] text-muted-foreground">
          AI support assistant
        </p>
        <p
          className={cn(
            "mt-3 font-display font-semibold leading-snug text-clay",
            compact ? "text-xl" : "text-2xl md:text-2xl",
          )}
        >
          {compact
            ? "Pilot draft replies first."
            : "Recommendation: Pilot draft replies first."}
        </p>

        <dl className={cn("mt-5 space-y-3", compact ? "text-sm" : "text-sm")}>
          {ROWS.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 border-t border-border pt-3 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-3"
            >
              <dt className="text-xs font-semibold uppercase tracking-[0.1em] text-foreground">
                {row.label}
              </dt>
              <dd className="leading-relaxed text-muted-foreground">{row.detail}</dd>
            </div>
          ))}
        </dl>

        {compact ? null : (
          <p className="mt-5 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
            <span className="font-semibold text-foreground">
              What would change the decision?
            </span>{" "}
            Stop if reviewing and correcting drafts takes longer than writing
            replies from scratch. Reassess if accuracy declines.
          </p>
        )}
      </div>
    </aside>
  );
}
