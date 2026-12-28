/**
 * Registry of all published Signal Over Noise issues.
 *
 * To add next week's issue:
 *   1. Create `client/src/pages/pulse/<slug>.tsx` with the issue body.
 *   2. Add an entry to `allPulseIssues` below (newest first).
 *   3. Add a lazy import + Route in App.tsx pointing to `/pulse/<slug>`.
 *   4. Add the issue to `scripts/lib/static-pages.mjs`.
 *   5. Add a Next issue link on the previous week's page.
 *   6. Confirm the sitemap includes `/pulse/<slug>` after build.
 */

export type PulseIssue = {
  slug: string;
  title: string;
  weekOf: string; // ISO date, e.g. "2026-09-21"
  publishedAt: string; // ISO date
  centralSignal: string;
};

export const allPulseIssues: PulseIssue[] = [
  {
    slug: "2026-12-28",
    title: "Signal Over Noise: Week of December 28, 2026",
    weekOf: "2026-12-28",
    publishedAt: "2026-12-28",
    centralSignal: "The bottleneck moved from building to proving.",
  },
  {
    slug: "2026-12-21",
    title: "Signal Over Noise: Week of December 21, 2026",
    weekOf: "2026-12-21",
    publishedAt: "2026-12-21",
    centralSignal:
      "The agent is becoming an employee, so the business being built is the governance harness.",
  },
  {
    slug: "2026-12-14",
    title: "Signal Over Noise: Week of December 14, 2026",
    weekOf: "2026-12-14",
    publishedAt: "2026-12-14",
    centralSignal:
      "Autonomy is being repriced. The question is who holds the keys.",
  },
  {
    slug: "2026-12-07",
    title: "Signal Over Noise: Week of December 7, 2026",
    weekOf: "2026-12-07",
    publishedAt: "2026-12-07",
    centralSignal: "The agent layer is now the operating layer, and governance is the product.",
  },
  {
    slug: "2026-11-23",
    title: "Signal Over Noise: Week of November 23, 2026",
    weekOf: "2026-11-23",
    publishedAt: "2026-11-29",
    centralSignal: "The harness is the business. The model is a vendor.",
  },
  {
    slug: "2026-11-16",
    title: "Signal Over Noise: Week of November 16, 2026",
    weekOf: "2026-11-16",
    publishedAt: "2026-11-22",
    centralSignal: "The agent layer is becoming the business layer.",
  },
  {
    slug: "2026-11-09",
    title: "Signal Over Noise: Week of November 9, 2026",
    weekOf: "2026-11-09",
    publishedAt: "2026-11-15",
    centralSignal:
      "The advantage is no longer model access. It is the governed operating layer around the model.",
  },
  {
    slug: "2026-11-02",
    title: "Signal Over Noise: Week of November 2, 2026",
    weekOf: "2026-11-02",
    publishedAt: "2026-11-08",
    centralSignal:
      "The emerging advantage is a governed operating loop: agents that take action, make their evidence visible, stay inside policy boundaries, and route irreversible steps to people.",
  },
  {
    slug: "2026-10-26",
    title: "Signal Over Noise: Week of October 26, 2026",
    weekOf: "2026-10-26",
    publishedAt: "2026-11-01",
    centralSignal:
      "The agent layer is becoming the business layer, but durable advantage is moving from what an agent can do to how rigorously its actions are bounded, evidenced, and tied to an economic loop.",
  },
  {
    slug: "2026-10-19",
    title: "Signal Over Noise: Week of October 19, 2026",
    weekOf: "2026-10-19",
    publishedAt: "2026-10-20",
    centralSignal:
      "Software that does the work, with a paper trail, is replacing software that suggests it.",
  },
  {
    slug: "2026-10-12",
    title: "Signal Over Noise: Week of October 12, 2026",
    weekOf: "2026-10-12",
    publishedAt: "2026-10-18",
    centralSignal:
      "The agent layer is now the business layer, and the differentiator is governance, not model access.",
  },
  {
    slug: "2026-10-05",
    title: "Signal Over Noise: Week of October 5, 2026",
    weekOf: "2026-10-05",
    publishedAt: "2026-10-11",
    centralSignal:
      "The agent layer got a control plane. Permissioning is now the product.",
  },
  {
    slug: "2026-09-28",
    title: "Signal Over Noise: Week of September 28, 2026",
    weekOf: "2026-09-28",
    publishedAt: "2026-10-04",
    centralSignal: "The agent layer is becoming the workflow surface.",
  },
  {
    slug: "2026-09-21",
    title: "Signal Over Noise: Week of September 21, 2026",
    weekOf: "2026-09-21",
    publishedAt: "2026-09-21",
    centralSignal:
      "The agent layer is becoming the business layer, but the durable advantage is controlled operating design.",
  },
  {
    slug: "2026-09-14",
    title: "Signal Over Noise: Week of September 14, 2026",
    weekOf: "2026-09-14",
    publishedAt: "2026-09-14",
    centralSignal: "The agent layer is becoming the operating layer.",
  },
  {
    slug: "2026-08-28",
    title: "Signal Over Noise: Week of August 28, 2026",
    weekOf: "2026-08-28",
    publishedAt: "2026-08-28",
    centralSignal:
      "The market is shifting from prompt-driven AI to agentic work that can act across interfaces, execute defined workflows, and produce monetizable outcomes.",
  },
];

export function getPulseIssue(slug: string): PulseIssue | undefined {
  return allPulseIssues.find(issue => issue.slug === slug);
}

export function formatWeekOf(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
