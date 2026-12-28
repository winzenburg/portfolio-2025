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
 *   ogImageAlt?: string;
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
    title: "Ryan Winzenburg | Product and AI Partner for Enterprise B2B",
    description:
      "Product and AI strategy for enterprise B2B leaders, from 25 years in product and UX. Start with a five-day Product Investment Review and a ranked plan.",
    ogImage: "/images/about-hero.webp",
    ogType: "website",
    changefreq: "weekly",
    priority: "1.0",
    jsonLdType: "WebSite",
  },
  {
    path: "/work",
    title: "Product Strategy Case Studies: Aetna, Comcast, Pitney Bowes",
    description:
      "Product strategy case studies from CVS Health / Aetna, Comcast and Pitney Bowes. Each one pairs the decision I led with what changed afterward.",
    ogImage: "/images/work-hero.webp",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/about",
    title: "About Ryan Winzenburg | Product and AI Partner",
    description:
      "Ryan Winzenburg is a Product and AI Partner with 25 years of enterprise B2B product strategy, including Comcast, CVS Health / Aetna, and Pitney Bowes. He helps product leaders validate a bet before the build.",
    ogImage: "/images/about-hero.webp",
    ogType: "profile",
    changefreq: "monthly",
    priority: "0.95",
  },
  {
    path: "/how-it-works",
    title: "How it works | Decide, Prove, Run | Ryan Winzenburg",
    description:
      "How Product Investment Review, Product Validation, and Embedded Product and AI Lead run as one method: Decide, Prove, Run. People make the strategic calls. A person approves before anything ships or sends.",
    ogImage: "/images/methodology-hero.webp",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/consulting",
    title: "Consulting and Services for Enterprise B2B Product Leaders | Ryan Winzenburg",
    description:
      "Three engagements for enterprise B2B product leaders: Product Investment Review ($7,500, five business days), Product Validation (from $24,000, four weeks) and Embedded Product and AI Lead (monthly).",
    ogImage: "/images/services-hero.webp",
    changefreq: "monthly",
    priority: "0.9",
  },
  {
    path: "/services",
    title: "Consulting and Services for Enterprise B2B Product Leaders | Ryan Winzenburg",
    description:
      "Three engagements for enterprise B2B product leaders: Product Investment Review ($7,500, five business days), Product Validation (from $24,000, four weeks) and Embedded Product and AI Lead (monthly).",
    ogImage: "/images/services-hero.webp",
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    path: "/assessment",
    title: "AI and Product Risk Check | Ryan Winzenburg",
    description:
      "Twenty questions about how your team decides what to build. Get a maturity score, your three largest product risks, and a recommended starting engagement. About six minutes. No email required.",
    ogImage: "/images/services-hero.webp",
    changefreq: "monthly",
    priority: "0.7",
  },
  {
    path: "/articles",
    title: "Writing on making product and AI work pay back | Ryan Winzenburg",
    description:
      "Writing on making product and AI work pay back. Articles on AI-augmented design workflows, design operations, design systems, UX leadership, and product strategy from 25 years of enterprise design leadership.",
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
      "Write to Ryan Winzenburg about a revenue or cost target you are working toward. Reply within a day. Fixed-fee proposal within three business days if there is a fit.",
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
    title: "Kinlet: Removing Demo Features That Failed Caregiver Use | Ryan Winzenburg",
    description:
      "Founder work on Kinlet. Removed features that looked strong in demos and failed in real caregiver use.",
    ogImage: "/images/kinlet-hero-2026.webp",

    ogType: "article",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/case-study/pitney-bowes",
    title: "Pitney Bowes Design System | Ryan Winzenburg",
    description:
      "Led the design system rollout across 300+ products at Pitney Bowes Software, cutting development time by roughly 50%.",
    ogImage: "/images/services-hero.webp",
    ogType: "article",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/case-study/saas-design-system",
    title: "SaaS Design System Case Study | Ryan Winzenburg",
    description:
      "How a SaaS design system was structured for velocity, consistency, and adoption across product teams.",
    ogImage: "/images/kinetic-ui-site-og.webp",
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
      "Foundpath is guided interviews and workbooks for finding meaningful work at any point. The live site leads with individuals, with paths for changing careers and retiring. Coaches remain a secondary path.",
    ogImage: "/images/foundpath-hero-2026.webp",

    ogType: "article",
    changefreq: "monthly",
    priority: "0.8",
  },
  {
    path: "/case-study/camp-luxe",
    title:
      "Camp Luxe: A Direct Booking Business for Property Managers | Ryan Winzenburg",
    description:
      "Camp Luxe helps property managers and hosts build a direct booking channel they own and pay less in platform fees. The owner's vacation rentals at camp-luxe.com are the proof of concept.",
    ogImage: "/images/camp-luxe-for-hosts-hero-2026.webp",
    ogImageAlt: "Camp Luxe for-hosts page: a direct booking business for property managers",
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
    title: "Subscribe to Signal Over Noise | Ryan Winzenburg",
    description:
      "The week in AI and product strategy, for leaders who want outcomes.",
    ogImage: "/images/contact-hero.webp",
    changefreq: "monthly",
    priority: "0.6",
  },
  {
    path: "/pulse",
    title: "Signal Over Noise Archive | Ryan Winzenburg",
    description:
      "Past issues of Signal Over Noise: the week in AI and product strategy, for leaders who want outcomes.",
    ogImage: "/images/contact-hero.webp",
    changefreq: "weekly",
    priority: "0.6",
  },
  {
    path: "/pulse/2026-12-28",
    title: "Signal Over Noise: Week of December 28, 2026 | Ryan Winzenburg",
    description:
      "The bottleneck moved from building to proving.",
    ogImage: "/images/pulse/2026-12-28-hero.jpg",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-12-21",
    title: "Signal Over Noise: Week of December 21, 2026 | Ryan Winzenburg",
    description:
      "The agent is becoming an employee, so the business being built is the governance harness.",
    ogImage: "/images/articles/weekly-rhythm-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-12-14",
    title: "Signal Over Noise: Week of December 14, 2026 | Ryan Winzenburg",
    description:
      "Autonomy is being repriced. The question is who holds the keys.",
    ogImage: "/images/articles/the-agent-layer-is-becoming-the-business-layer-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-12-07",
    title: "Signal Over Noise: Week of December 7, 2026 | Ryan Winzenburg",
    description: "The agent layer is now the operating layer, and governance is the product.",
    ogImage: "/images/articles/the-agent-layer-is-becoming-the-business-layer-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-11-23",
    title: "Signal Over Noise: Week of November 23, 2026 | Ryan Winzenburg",
    description: "The harness is the business. The model is a vendor.",
    ogImage: "/images/articles/the-agent-layer-is-becoming-the-business-layer-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-11-16",
    title: "Signal Over Noise: Week of November 16, 2026 | Ryan Winzenburg",
    description: "The agent layer is becoming the business layer.",
    ogImage: "/images/articles/ai-orchestration-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-11-09",
    title: "Signal Over Noise: Week of November 9, 2026 | Ryan Winzenburg",
    description: "The advantage is no longer model access. It is the governed operating layer around the model.",
    ogImage: "/images/articles/business-operating-system-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-11-02",
    title: "Signal Over Noise: Week of November 2, 2026 | Ryan Winzenburg",
    description: "The emerging advantage is a governed operating loop: agents that take action, make their evidence visible, stay inside policy boundaries, and route irreversible steps to people.",
    ogImage: "/images/articles/ai-cost-control-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-10-26",
    title: "Signal Over Noise: Week of October 26, 2026 | Ryan Winzenburg",
    description: "The agent layer is becoming the business layer, but durable advantage is moving from what an agent can do to how rigorously its actions are bounded, evidenced, and tied to an economic loop.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-10-19",
    title: "Signal Over Noise: Week of October 19, 2026 | Ryan Winzenburg",
    description: "Software that does the work, with a paper trail, is replacing software that suggests it.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-10-12",
    title: "Signal Over Noise: Week of October 12, 2026 | Ryan Winzenburg",
    description: "The agent layer is now the business layer, and the differentiator is governance, not model access.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-10-05",
    title: "Signal Over Noise: Week of October 5, 2026 | Ryan Winzenburg",
    description: "The agent layer got a control plane. Permissioning is now the product.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-09-28",
    title: "Signal Over Noise: Week of September 28, 2026 | Ryan Winzenburg",
    description: "The agent layer is becoming the workflow surface.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-09-21",
    title: "Signal Over Noise: Week of September 21, 2026 | Ryan Winzenburg",
    description: "The agent layer is becoming the business layer, but the durable advantage is controlled operating design.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-09-14",
    title: "Signal Over Noise: Week of September 14, 2026 | Ryan Winzenburg",
    description: "The agent layer is becoming the operating layer.",
    ogImage: "/images/contact-hero.webp",
    ogType: "article",
    changefreq: "yearly",
    priority: "0.5",
  },
  {
    path: "/pulse/2026-08-28",
    title: "Signal Over Noise: Week of August 28, 2026 | Ryan Winzenburg",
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
  // /services is an alias; keep the consulting URL as the sole canonical.
  if (page.path === "/services" || page.path === "/services/") {
    return `${SITE_ORIGIN}/consulting/`;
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
