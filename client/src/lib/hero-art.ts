/**
 * Hi-res hero art. Most files are about 2880–2912px wide and have a 1456px
 * sibling for smaller screens. Focal points keep heads inside a cover crop.
 * Framed case-study heroes ship as a single file with no 1456w sibling.
 * Paths are site-root paths (no base prefix).
 */
export interface HeroSpec {
  width: number;
  height: number;
  /** CSS object-position, for example "50% 20%". */
  focus: string;
  /** When false, skip the 1456w srcset sibling. Defaults to true. */
  responsive?: boolean;
}

export interface ResolvedHero extends HeroSpec {
  src: string;
  srcSet?: string;
}

const HEROES: Record<string, HeroSpec> = {
  "/images/articles/the-agent-is-the-new-user-hero.webp": { width: 1280, height: 720, focus: "50% 50%", responsive: false },
  "/images/home-hero-climb.webp": { width: 2912, height: 2183, focus: "45% 50%" },
  "/images/home-hero-map.webp": {
    width: 796,
    height: 645,
    focus: "50% 50%",
    responsive: false,
  },
  "/images/home-hero-routes-temp.webp": {
    width: 2880,
    height: 1620,
    focus: "50% 45%",
  },
  "/images/services-hero.webp": { width: 2912, height: 1632, focus: "40% 48%" },
  "/images/work-hero.webp": { width: 2912, height: 1632, focus: "50% 18%" },
  "/images/about-hero.webp": { width: 2912, height: 1632, focus: "46% 32%" },
  "/images/articles-hero.webp": { width: 2912, height: 1632, focus: "50% 12%" },
  "/project-buildout-hero.webp": { width: 2880, height: 1886, focus: "60% 50%" },
  "/project-cvs-aetna-hero.webp": { width: 2880, height: 1886, focus: "70% 25%" },
  "/project-comcast-design-system.webp": { width: 2880, height: 2050, focus: "50% 0%" },
  "/images/kinlet-hero-2026.webp": {
    width: 2400,
    height: 1500,
    focus: "50% 50%",
    responsive: false,
  },
  "/images/foundpath-hero-2026.webp": {
    width: 1600,
    height: 1000,
    focus: "50% 50%",
    responsive: false,
  },
  "/images/camp-luxe-for-hosts-hero-2026.webp": {
    width: 1600,
    height: 1000,
    focus: "50% 50%",
    responsive: false,
  },
  "/images/winzinvest-hero-2026.webp": {
    width: 2400,
    height: 1500,
    focus: "50% 50%",
    responsive: false,
  },
  "/images/articles/ai-augmented-workflow-hero.webp": { width: 2880, height: 1615, focus: "50% 45%" },
  "/images/articles/ai-coding-economics-hero.webp": { width: 2880, height: 1620, focus: "50% 55%" },
  "/images/articles/ai-cost-control-hero.webp": { width: 2880, height: 1615, focus: "45% 45%" },
  "/images/articles/ai-isnt-a-feature-workflow-hero.webp": { width: 2880, height: 1620, focus: "50% 55%" },
  "/images/articles/ai-orchestration-hero.webp": { width: 2880, height: 1615, focus: "50% 45%" },
  "/images/articles/ai-powered-market-validation-hero.webp": { width: 2880, height: 1615, focus: "50% 60%" },
  "/images/articles/ai-tech-stack-hero.webp": { width: 2880, height: 1615, focus: "50% 50%" },
  "/images/articles/ai-tool-stack-hero.webp": { width: 2880, height: 1615, focus: "45% 45%" },
  "/images/articles/ai-ux-maturity-level-3-hero.webp": { width: 2880, height: 1620, focus: "60% 40%" },
  "/images/articles/audience-first-go-to-market-hero.webp": { width: 2880, height: 1615, focus: "50% 55%" },
  "/images/articles/autonomous-ai-coding-hero.webp": { width: 2880, height: 1620, focus: "50% 55%" },
  "/images/articles/brand-first-hero.webp": { width: 2880, height: 1615, focus: "50% 50%" },
  "/images/articles/business-operating-system-hero.webp": { width: 2880, height: 1615, focus: "50% 30%" },
  "/images/articles/choosing-ai-coding-mode-hero.webp": { width: 2880, height: 1620, focus: "50% 55%" },
  "/images/articles/complete-workflow-hero.webp": { width: 2880, height: 1615, focus: "50% 55%" },
  "/images/articles/compound-intelligence-hero.webp": { width: 2880, height: 1612, focus: "55% 45%" },
  "/images/articles/context7-hero.webp": { width: 2880, height: 1615, focus: "40% 55%" },
  "/images/articles/debugging-ai-workflows-hero.webp": { width: 2880, height: 1615, focus: "50% 60%" },
  "/images/articles/design-system-4-weeks-hero.webp": { width: 2880, height: 1615, focus: "50% 40%" },
  "/images/articles/design-systems-fail-hero.webp": { width: 2880, height: 1615, focus: "50% 40%" },
  "/images/articles/dev-quality-hero.webp": { width: 2880, height: 1615, focus: "45% 50%" },
  "/images/articles/docs-system-hero.webp": { width: 2880, height: 1615, focus: "55% 45%" },
  "/images/articles/docs-system-of-record-hero.webp": { width: 2880, height: 1615, focus: "45% 50%" },
  "/images/articles/dual-filter-hero.webp": { width: 2880, height: 1615, focus: "55% 65%" },
  "/images/articles/fresh-context-per-iteration-hero.webp": { width: 2880, height: 1612, focus: "40% 60%" },
  "/images/articles/gamification-hero.webp": { width: 2880, height: 1615, focus: "40% 55%" },
  "/images/articles/glif-hero.webp": { width: 2880, height: 1615, focus: "50% 55%" },
  "/images/articles/hub-evolution-hero.webp": { width: 2880, height: 1615, focus: "60% 60%" },
  "/images/articles/hub-hero.webp": { width: 2880, height: 1615, focus: "50% 60%" },
  "/images/articles/integration-docs-hero.webp": { width: 2880, height: 1612, focus: "60% 40%" },
  "/images/articles/interface-problem-hero.webp": { width: 2880, height: 1620, focus: "50% 60%" },
  "/images/articles/kill-greenlight-hero.webp": { width: 2880, height: 1615, focus: "45% 45%" },
  "/images/articles/lindy-hero.webp": { width: 2880, height: 1615, focus: "50% 55%" },
  "/images/articles/maker-vs-manager-hero.webp": { width: 2880, height: 1615, focus: "55% 55%" },
  "/images/articles/map-the-work-before-you-automate-it-hero.webp": { width: 2880, height: 1620, focus: "45% 55%" },
  "/images/articles/the-product-got-cheap-the-customer-didnt-hero.webp": { width: 2880, height: 1620, focus: "50% 50%" },
  "/images/articles/why-ai-built-products-drift-hero.webp": { width: 2880, height: 1615, focus: "50% 60%" },
  "/images/articles/ask-for-the-worst-month-hero.webp": { width: 2880, height: 1615, focus: "55% 60%" },
  "/images/articles/autonomy-is-earned-hero.webp": { width: 2880, height: 1615, focus: "45% 55%" },
  "/images/articles/what-does-one-decision-cost-hero.webp": { width: 2880, height: 1620, focus: "55% 50%" },
  "/images/articles/a-website-is-a-living-product-hero.webp": {
    width: 1280,
    height: 720,
    focus: "50% 50%",
    responsive: false,
  },
  "/images/articles/micro-interactions-hero.webp": { width: 2880, height: 1615, focus: "45% 60%" },
  "/images/articles/monetization-strategy-hero.webp": { width: 2880, height: 1615, focus: "55% 55%" },
  "/images/articles/mvp-strategy-hero.webp": { width: 2880, height: 1615, focus: "50% 65%" },
  "/images/articles/open-source-hero.webp": { width: 2880, height: 1615, focus: "45% 55%" },
  "/images/articles/personalization-hero.webp": { width: 2880, height: 1615, focus: "55% 55%" },
  "/images/articles/portfolio-hero.webp": { width: 2880, height: 1615, focus: "60% 60%" },
  "/images/articles/quality-gates-ai-hero.webp": { width: 2880, height: 1615, focus: "55% 55%" },
  "/images/articles/results-hero.webp": { width: 2880, height: 1615, focus: "50% 50%" },
  "/images/articles/rocks-not-tasks-hero.webp": { width: 2880, height: 1615, focus: "45% 40%" },
  "/images/articles/rule-consolidation-hero.webp": { width: 2880, height: 1615, focus: "50% 60%" },
  "/images/articles/rules-agents-hero.webp": { width: 2880, height: 1572, focus: "50% 50%" },
  "/images/articles/saas-problem-hero.webp": { width: 2880, height: 1615, focus: "35% 50%" },
  "/images/articles/scaling-strategy-hero.webp": { width: 2880, height: 1615, focus: "50% 50%" },
  "/images/articles/security-gate-hero.webp": { width: 2880, height: 1615, focus: "50% 65%" },
  "/images/articles/self-validating-ai-agents-hero.webp": { width: 2880, height: 1620, focus: "50% 50%" },
  "/images/articles/strategic-questions-ai-hero.webp": { width: 2880, height: 1612, focus: "50% 50%" },
  "/images/articles/supabase-mcp-hero.webp": { width: 2880, height: 1615, focus: "50% 50%" },
  "/images/articles/the-agent-layer-is-becoming-the-business-layer-hero.webp": { width: 2880, height: 1620, focus: "50% 50%" },
  "/images/articles/weekly-rhythm-hero.webp": { width: 2880, height: 1615, focus: "50% 60%" },
  "/images/articles/writing-prds-for-ai-hero.webp": { width: 2880, height: 1620, focus: "50% 70%" },
};

function heroPath(src: string): string {
  const withoutQuery = src.split("?")[0] ?? src;
  if (withoutQuery.startsWith("/")) return withoutQuery;
  try {
    if (withoutQuery.startsWith("http://") || withoutQuery.startsWith("https://")) {
      return new URL(withoutQuery).pathname;
    }
  } catch {
    return withoutQuery;
  }
  return `/${withoutQuery}`;
}

/** Srcset and focal point for a known hero. Returns null for other images. */
export function heroSpec(src: string): ResolvedHero | null {
  const path = heroPath(src);
  const spec = HEROES[path];
  if (!spec) return null;
  if (spec.responsive === false) {
    return {
      ...spec,
      src: path,
    };
  }
  const variant = path.replace(/\.webp$/, "-1456w.webp");
  return {
    ...spec,
    src: path,
    srcSet: `${variant} 1456w, ${path} ${spec.width}w`,
  };
}
