const COSTS = [
  {
    name: "Attention",
    question: "Do they see you and understand what you do in seconds?",
  },
  {
    name: "Trust",
    question: "Do they believe you can deliver and will still be around?",
  },
  {
    name: "Switching",
    question: "What do they give up by leaving what they use now?",
  },
  {
    name: "Risk",
    question: "What happens to them if this choice goes wrong?",
  },
  {
    name: "Effort",
    question: "How much work is it to start, learn, and get value?",
  },
] as const;

const STEPS = [
  "Write down what one specific buyer gives up",
  "Find the most expensive cost",
  "Spend the saved build time on that cost",
  "Climb the commitment ladder: time, reputation, money",
] as const;

/**
 * Inline framework figure for the Customer Cost Map article.
 * HTML carries the readable labels. SVG only draws the shift and the loop.
 */
export default function CustomerCostMapDiagram() {
  return (
    <figure
      className="ds-card ds-card--default not-prose my-10 overflow-hidden"
      aria-labelledby="customer-cost-map-title"
    >
      <figcaption className="border-b border-border px-5 py-4 sm:px-6">
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-clay">
          Framework
        </p>
        <h3
          id="customer-cost-map-title"
          className="mt-1 font-display text-2xl font-medium leading-tight text-foreground"
        >
          The Customer Cost Map
        </h3>
      </figcaption>

      <div className="space-y-8 px-5 py-6 sm:px-6">
        <section aria-labelledby="customer-cost-map-shift">
          <h4
            id="customer-cost-map-shift"
            className="text-xs font-bold uppercase tracking-[0.1em] text-clay"
          >
            The shift
          </h4>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div className="border border-border bg-background px-4 py-4">
              <p className="text-sm font-semibold text-foreground">Building</p>
              <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                Cheap and fast. Days or weeks.
              </p>
              <svg
                viewBox="0 0 240 28"
                className="mt-4 h-7 w-28 text-primary"
                aria-hidden="true"
              >
                <line
                  x1="4"
                  y1="14"
                  x2="78"
                  y2="14"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="78" cy="14" r="5" fill="currentColor" />
              </svg>
            </div>
            <div className="border border-border bg-background px-4 py-4">
              <p className="text-sm font-semibold text-foreground">Customer costs</p>
              <p className="mt-1 text-base leading-relaxed text-muted-foreground">
                Still expensive. Attention, trust, switching, risk, and effort.
              </p>
              <svg
                viewBox="0 0 240 28"
                className="mt-4 h-7 w-44 text-foreground"
                aria-hidden="true"
              >
                <path
                  d="M4 18 C 48 18, 62 8, 96 12 S 150 24, 186 14 S 220 8, 236 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </section>

        <section aria-labelledby="customer-cost-map-costs">
          <h4
            id="customer-cost-map-costs"
            className="text-xs font-bold uppercase tracking-[0.1em] text-clay"
          >
            Five customer costs
          </h4>
          <p className="mt-2 text-base leading-relaxed text-muted-foreground">
            What a buyer actually pays to choose you.
          </p>
          <ol className="mt-4 divide-y divide-border border border-border">
            {COSTS.map((cost, index) => (
              <li
                key={cost.name}
                className="grid gap-1 bg-background px-4 py-3 sm:grid-cols-[7.5rem_1fr] sm:items-baseline sm:gap-4"
              >
                <p className="font-semibold text-foreground">
                  <span className="mr-2 text-primary">{index + 1}</span>
                  {cost.name}
                </p>
                <p className="text-base leading-relaxed text-muted-foreground">
                  {cost.question}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="customer-cost-map-loop">
          <h4
            id="customer-cost-map-loop"
            className="text-xs font-bold uppercase tracking-[0.1em] text-clay"
          >
            Four step loop
          </h4>
          <p className="mt-2 text-base leading-relaxed text-muted-foreground">
            How to spend the saved build time. Costs are cheapest to lower before the real build.
          </p>
          <ol className="mt-4 grid gap-3 md:grid-cols-2">
            {STEPS.map((step, index) => (
              <li
                key={step}
                className="flex gap-3 border border-border bg-background px-4 py-3"
              >
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-semibold text-background"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <p className="text-base leading-relaxed text-foreground">
                  <span className="sr-only">Step {index + 1}. </span>
                  {step}
                </p>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0 text-primary"
              aria-hidden="true"
            >
              <path
                d="M7 7h8a4 4 0 0 1 0 8H9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M11 12 8 15l3 3"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Then repeat. Once the top cost comes down, the next one shows up.
          </p>
        </section>
      </div>
    </figure>
  );
}
