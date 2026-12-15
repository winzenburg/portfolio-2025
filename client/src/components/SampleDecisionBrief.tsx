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
        "overflow-hidden rounded-sm border border-ink/20 bg-studio-card text-ink shadow-[0_1px_0_rgba(17,34,52,0.06)]",
        className,
      )}
      aria-label="Illustrative sample decision brief"
    >
      <div className="flex items-center justify-between gap-3 border-b border-ink/15 bg-paper px-4 py-2.5 sm:px-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
          Illustrative example
        </p>
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-verm-text">
          Sample Decision Brief
        </p>
      </div>

      <div className={cn("px-4 sm:px-5", compact ? "py-4" : "py-5")}>
        <div
          aria-hidden="true"
          className="mb-4 h-px w-16 bg-navy"
        />
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
          AI support assistant
        </p>
        <p
          className={cn(
            "mt-3 font-display font-semibold leading-snug text-verm-text",
            compact ? "text-xl" : "text-2xl md:text-[1.65rem]",
          )}
        >
          {compact
            ? "Pilot draft replies first."
            : "Recommendation: Pilot draft replies first."}
        </p>

        <dl className={cn("mt-5 space-y-3", compact ? "text-sm" : "text-[15px]")}>
          {ROWS.map((row) => (
            <div
              key={row.label}
              className="grid gap-1 border-t border-ink/10 pt-3 sm:grid-cols-[9.5rem_minmax(0,1fr)] sm:gap-3"
            >
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ink">
                {row.label}
              </dt>
              <dd className="leading-relaxed text-ink-muted">{row.detail}</dd>
            </div>
          ))}
        </dl>

        {compact ? null : (
          <p className="mt-5 border-t border-ink/15 pt-4 text-sm leading-relaxed text-ink-muted">
            <span className="font-semibold text-ink">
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
