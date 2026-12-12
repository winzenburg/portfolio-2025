/**
 * SEO metadata for non-article routes.
 * Used by sitemap generation and static HTML shell generation.
 * Path keys omit trailing slashes (home is "/"); absolute URLs add them.
 */

import { SITE_ORIGIN } from "./articles-metadata.mjs";

/**
 * @typedef {{
 *   path: string;
 *   title: string;
 *   description: string;
 *   ogImage: string;
 *   ogType?: string;
 *   changefreq?: string;
 *   priority?: string;
 *   noIndex?: boolean;
 *   jsonLdType?: string;
 * }} StaticPageSeo
 */

/** @type {StaticPageSeo[]} */
export const STATIC_PAGES = [
  {
    path: "/",
    title: "AI Product Validation and Fractional Product Strategy for Enterprise B2B | Ryan Winzenburg",
    description:
      "Find out if a product bet holds up with real users before your team commits a quarter of engineering time. AI Product Validation and Fractional Product Strategy for enterprise B2B.",
    ogImage: "/images/about-hero.webp",
    ogType: "website",
    changefreq: "weekly",
    priority: "1.0",
    jsonLdType: "WebSite",
  },
  {
    path: "/work",
    title: "Case Studies | AI Product Validation and Product Strategy, Enterprise B2B | Ryan Winzenburg",
    description:
      "Case studies in enterprise B2B product strategy: AI Product Validation, design systems, and product operating model across Fortune 50 and recent founder engagements.",
    ogImage: "/images/work-hero.webp",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/about",
    title: "About Ryan Winzenburg | AI Product Validation and Fractional Product Strategy",
    description:
      "Ryan Winzenburg has spent 25 years on enterprise B2B product strategy, including Comcast, CVS Health / Aetna, and Pitney Bowes. He helps product leaders validate a bet before the build.",
    ogImage: "/images/about-hero.webp",
    ogType: "profile",
    changefreq: "monthly",
    priority: "0.95",
  },
  {
    path: "/how-it-works",
    title: "How it works | Validate, Build, Scale | Ryan Winzenburg",
    description:
      "How AI Product Validation and Fractional Product Strategy run as one method: Validate, Build, Scale. People make the strategic calls. Production engineering stays with your team.",
    ogImage: "/images/methodology-hero.webp",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/consulting",
    title: "AI Product Validation and Fractional Product Strategy | Consulting | Ryan Winzenburg",
    description:
      "For enterprise B2B product leaders about to fund an AI product bet. Validate it with real users first, then leave with a go, no-go, or pivot call and a v1 hi-fi prototype.",
    ogImage: "/images/services-hero.webp",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/services",
    title: "AI Product Validation and Fractional Product Strategy | Consulting | Ryan Winzenburg",
    description:
      "For enterprise B2B product leaders about to fund an AI product bet. Validate it with real users first, then leave with a go, no-go, or pivot call and a v1 hi-fi prototype.",
    ogImage: "/images/services-hero.webp",
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    path: "/assessment",
    title: "Product Risk and UX Maturity Assessment | Ryan Winzenburg",
    description:
      "Twenty questions about how your team decides what to build. Get a maturity score, your three largest product risks, and a recommended starting engagement. About six minutes. No email required.",
    ogImage: "/images/services-hero.webp",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/articles",
    title: "Articles on AI Design Workflows, DesignOps & Product Strategy | Ryan Winzenburg",
    description:
      "Articles on AI-augmented design workflows, design operations, design systems, UX leadership, and product strategy from 25 years of enterprise design leadership.",
    ogImage: "/images/articles-hero.webp",
    changefreq: "weekly",
    priority: "0.9",
  },
  {
    path: "/resources",
    title: "Resources | Skill Packs for Product, UX, and Front-End | Ryan Winzenburg",
    description:
      "Download Ryan Winzenburg's Double Diamond and UX competency skill packs for Cursor and Grok, with guidance on which skill to use in Discover, Define, Develop, and Deliver.",
    ogImage: "/images/methodology-hero.webp",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/contact",
    title: "Contact | Talk Through Your Product Bet | Ryan Winzenburg",
    description:
      "Write to Ryan Winzenburg about a product bet you are about to fund. Reply within a day. Fixed-fee proposal within three business days if there is a fit.",
    ogImage: "/images/contact-hero.webp",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/privacy",
    title: "Privacy | Ryan Winzenburg",
    description:
      "What this site stores: PostHog page analytics, Netlify contact form fields, and a Resend newsletter contact. Deletion requests go to ryan@winzenburg.com.",
    ogImage: "/images/contact-hero.webp",
    changefreq: "yearly",
    priority: "0.3",
  },
  {
    path: "/gallery",
    title: "Illustration Gallery | Ryan Winzenburg",
    description:
      "Selected editorial and conceptual illustrations created for articles and product storytelling.",
    ogImage: "/images/articles-hero.webp",
    changefreq: "monthly",
    priority: "0.5",
  },
  {
    path: "/case-study/cultivate",
    title: "Cultivate: Startup Operating System | Ryan Winzenburg",
    description:
      "Historical case study page retained for existing links. Not featured in current consulting proof.",
    ogImage: "/project-cultivate-bos.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.3",
    noIndex: true,
  },
  {
    path: "/case-study/kinlet",
    title: "Kinlet: AI-Powered Matching Platform | Ryan Winzenburg",
    description:
      "Product design and design system work for Kinlet, an AI-powered matching platform spanning onboarding, matching, and analytics.",
    ogImage: "/images/kinlet-hero-2026.webp",

    ogType: "article",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/case-study/saas-design-system",
    title: "SaaS Design System Case Study | Ryan Winzenburg",
    description:
      "How a SaaS design system was structured for velocity, consistency, and adoption across product teams.",
    ogImage: "/project-saas-design-system.webp",
    ogType: "article",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/case-study/comcast-design-system",
    title: "Comcast Design System Case Study | Ryan Winzenburg",
    description:
      "Enterprise design system work at Comcast: components, foundations, and governance for multi-product delivery.",
    ogImage: "/project-comcast-design-system-hero.webp",
    ogType: "article",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/case-study/buildout",
    title: "Commercial real estate product design case study | Ryan Winzenburg",
    description:
      "Historical case study page retained for existing links. Not featured in current consulting proof.",
    ogImage: "/project-buildout-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.3",
    noIndex: true,
  },
  {
    path: "/case-study/cvs-aetna",
    title: "CVS / Aetna Case Study | Ryan Winzenburg",
    description:
      "Enterprise UX and design systems work across CVS and Aetna digital product domains.",
    ogImage: "/project-cvs-aetna-hero.webp",
    ogType: "article",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/case-study/foundpath",
    title: "Foundpath: Validating an AI-Assisted Interview | Ryan Winzenburg",
    description:
      "Foundpath is a guided interview of about 45 minutes that ends in an AI-written report. Once the first version worked, I ran a free beta and chose coaches as the lead buyer from that evidence.",
    ogImage: "/images/foundpath-hero-2026.webp",

    ogType: "article",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/case-study/winzinvest",
    title: "Winzinvest: Execution Controls for RIAs | Ryan Winzenburg",
    description:
      "Systematic execution for RIAs and family offices. Every order across every client account must clear the same rules-based framework before it reaches Interactive Brokers.",
    ogImage: "/images/winzinvest-hero-2026.webp",

    ogType: "article",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/subscribe",
    title: "Subscribe to the Weekly AI Founder Pulse | Ryan Winzenburg",
    description:
      "A weekly brief for design and product leaders building with AI. Practical patterns, specific tools, and real examples from active work in design systems, product strategy, and AI workflow architecture.",
    ogImage: "/images/contact-hero.webp",
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    path: "/pulse",
    title: "Weekly AI Founder Pulse Archive | Ryan Winzenburg",
    description:
      "Past issues of the Weekly AI Founder Pulse: one decision-ready read each week on agents, governed automation and AI product strategy.",
    ogImage: "/images/contact-hero.webp",
    changefreq: "weekly",
    priority: "0.6",
  },
  {
    path: "/pulse/2026-12-07",
    title: "Weekly AI Founder Pulse: Week of December 7, 2026 | Ryan Winzenburg",
    description: "The agent layer is now the operating layer, and governance is the product.",
    ogImage: "/images/articles/the-agent-layer-is-becoming-the-business-layer-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-11-23",
    title: "Weekly AI Founder Pulse: Week of November 23, 2026 | Ryan Winzenburg",
    description: "The harness is the business. The model is a vendor.",
    ogImage: "/images/articles/the-agent-layer-is-becoming-the-business-layer-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-11-16",
    title: "Weekly AI Founder Pulse: Week of November 16, 2026 | Ryan Winzenburg",
    description: "The agent layer is becoming the business layer.",
    ogImage: "/images/articles/ai-orchestration-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-11-09",
    title: "Weekly AI Founder Pulse: Week of November 9, 2026 | Ryan Winzenburg",
    description: "The advantage is no longer model access. It is the governed operating layer around the model.",
    ogImage: "/images/articles/business-operating-system-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-11-02",
    title: "Weekly AI Founder Pulse: Week of November 2, 2026 | Ryan Winzenburg",
    description: "The emerging advantage is a governed operating loop: agents that take action, make their evidence visible, stay inside policy boundaries, and route irreversible steps to people.",
    ogImage: "/images/articles/ai-cost-control-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-10-26",
    title: "Weekly AI Founder Pulse: Week of October 26, 2026 | Ryan Winzenburg",
    description: "The agent layer is becoming the business layer, but durable advantage is moving from what an agent can do to how rigorously its actions are bounded, evidenced, and tied to an economic loop.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-10-19",
    title: "Weekly AI Founder Pulse: Week of October 19, 2026 | Ryan Winzenburg",
    description: "Software that does the work, with a paper trail, is replacing software that suggests it.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-10-12",
    title: "Weekly AI Founder Pulse: Week of October 12, 2026 | Ryan Winzenburg",
    description: "The agent layer is now the business layer, and the differentiator is governance, not model access.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-10-05",
    title: "Weekly AI Founder Pulse: Week of October 5, 2026 | Ryan Winzenburg",
    description: "The agent layer got a control plane. Permissioning is now the product.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-09-28",
    title: "Weekly AI Founder Pulse: Week of September 28, 2026 | Ryan Winzenburg",
    description: "The agent layer is becoming the workflow surface.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-09-21",
    title: "Weekly AI Founder Pulse: Week of September 21, 2026 | Ryan Winzenburg",
    description: "The agent layer is becoming the business layer, but the durable advantage is controlled operating design.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-09-14",
    title: "Weekly AI Founder Pulse: Week of September 14, 2026 | Ryan Winzenburg",
    description: "The agent layer is becoming the operating layer.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-08-28",
    title: "Weekly AI Founder Pulse: Week of August 28, 2026 | Ryan Winzenburg",
    description: "Agentic work that acts across interfaces and produces monetizable outcomes.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/unsubscribe",
    title: "Unsubscribe | Ryan Winzenburg",
    description: "Manage your newsletter subscription.",
    ogImage: "/images/contact-hero.webp",
    noIndex: true,
  },
];

/**
 * @param {StaticPageSeo} page
 */
export function staticPageAbsoluteUrl(page) {
  if (page.path === "/") {
    return `${SITE_ORIGIN}/`;
  }
  const path = page.path.endsWith("/") ? page.path : `${page.path}/`;
  return `${SITE_ORIGIN}${path}`;
}

/**
 * @param {StaticPageSeo} page
 */
export function staticPageAbsoluteImage(page) {
  if (page.ogImage.startsWith("http")) {
    return page.ogImage;
  }
  return `${SITE_ORIGIN}${page.ogImage}`;
}
