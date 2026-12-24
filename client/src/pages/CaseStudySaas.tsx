import React, { Suspense, lazy } from 'react';
import { Link } from 'wouter';
import { ArrowUpRight } from 'lucide-react';
import PageSeo from "@/components/PageSeo";

const CASE_STUDY_PATH = "/case-study/saas-design-system";
const CASE_STUDY_TITLE = "SaaS Design System Case Study | Ryan Winzenburg";
const CASE_STUDY_DESCRIPTION =
  "How a SaaS design system was structured for velocity, consistency, and adoption across product teams.";
const CASE_STUDY_OG_IMAGE = "/images/kinetic-ui-site-og.webp";
const KINETIC_UI_URL = "https://kinetic-ui.com";

const KineticEssentialDemo = lazy(() => import("@/components/kinetic-demo/KineticEssentialDemo"));

const caseStudyJsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://winzenburg.com/" },
      { "@type": "ListItem", position: 2, name: "Work", item: "https://winzenburg.com/work" },
      {
        "@type": "ListItem",
        position: 3,
        name: "SaaS Design System",
        item: "https://winzenburg.com/case-study/saas-design-system",
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    headline: "SaaS Design System Case Study",
    description: CASE_STUDY_DESCRIPTION,
    url: "https://winzenburg.com/case-study/saas-design-system",
    image: "https://winzenburg.com/images/kinetic-ui-site-og.webp",
  },
];

const CaseStudySaas: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageSeo
        title={CASE_STUDY_TITLE}
        description={CASE_STUDY_DESCRIPTION}
        path={CASE_STUDY_PATH}
        ogImage={CASE_STUDY_OG_IMAGE}
        ogType="article"
        jsonLd={caseStudyJsonLd}
      />
      {/* Back Link */}
      <div className="fixed top-6 left-6 z-50">
        <Link href="/work" className="flex items-center gap-2 px-4 py-2 bg-muted/80 backdrop-blur-sm border border-border/50 rounded-full text-muted-foreground hover:text-primary hover:border-primary/50 transition-all duration-200">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span className="text-sm font-medium">Back to Work</span>
        </Link>
      </div>

      {/* Hero Section */}
      <section className="studio-case-hero relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
          src={`${import.meta.env.BASE_URL}images/kinetic-ui-site-hero.webp`}
          alt="The kinetic-ui.com home page: Ship on-brand UI without the rework"
          className="w-full h-full object-cover opacity-40"
        />
                  <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <div className="inline-block px-4 py-2 bg-primary/20 border border-primary/20 rounded-full mb-6">
            <span className="text-primary text-sm font-medium">Hero Project · 2024</span>
          </div>
          <h1 className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold mb-6">
            Kinetic UI Design System
          </h1>
          <p className="text-xl text-muted-foreground mb-4">
            Automated token governance, delivered in 4 weeks
          </p>
          <p className="text-pretty text-base text-muted-foreground mb-8">
            Now the design system behind my client work.{" "}
            <a
              href={KINETIC_UI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4 hover:text-primary/80"
            >
              See it at kinetic-ui.com
              <span className="sr-only"> (opens in a new tab)</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </p>
          
          {/* Key Metrics */}
          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
            <div className="bg-muted backdrop-blur-sm border border-border rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">4 weeks</div>
              <div className="text-sm text-foreground/70">vs. 12+ months</div>
            </div>
            <div className="bg-muted backdrop-blur-sm border border-border rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">48</div>
              <div className="text-sm text-foreground/70">Component designs</div>
            </div>
            <div className="bg-muted backdrop-blur-sm border border-border rounded-lg p-6">
              <div className="text-3xl font-bold text-primary mb-2">84x</div>
              <div className="text-sm text-foreground/70">Faster Delivery</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-6 py-16">
        
        {/* The Challenge */}
        <section className="mb-16">
          <h2 className="font-['Playfair_Display'] text-4xl font-bold mb-6">The Challenge</h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-muted-foreground leading-relaxed mb-4">
              Enterprise SaaS companies face a critical challenge: building production-ready design systems takes a long time when the work is sequential. The traditional approach is a 7-person team working for 12+ months. By the time that system launches, the requirements have often moved.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The problem extends beyond just cost. Traditional design system development is sequential and slow. UX researchers conduct studies, designers create components, developers implement them, QA engineers test, and technical writers document. Each handoff introduces delays, miscommunication, and quality issues. By the time the system launches, business requirements have often changed, making portions of the work obsolete.
            </p>
            
          </div>

          {/* Design System Screenshot */}
          <div className="my-8 rounded-lg overflow-hidden border border-primary/20">
            <img loading="lazy" 
              src={`${import.meta.env.BASE_URL}images/kinetic-ui-site-components.webp`}
              alt="Kinetic UI components on kinetic-ui.com: a settings form, a record detail card, alerts with a progress bar, and a sign-up form"
              className="w-full"
            />
            <div className="bg-muted px-4 py-3 text-sm text-muted-foreground">
              <strong className="text-primary">Kinetic UI:</strong> Production-ready React components for building beautiful, accessible applications faster
            </div>
          </div>
        </section>

        {/* How the four weeks were spent */}
        <section className="mb-16">
          <h2 className="font-['Playfair_Display'] text-4xl font-bold mb-6">How the four weeks were spent</h2>
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-muted-foreground leading-relaxed">
              I ran the five-phase workflow with AI drafting components, tests, and documentation. I set the token architecture, reviewed every component, and decided what shipped.
            </p>
          </div>

          <div className="space-y-6">
            {/* Phase 1 */}
            <div className="bg-muted border border-primary/20 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">1</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-primary">Research & Strategy (2 days)</h3>
                  <p className="text-muted-foreground mb-3">
                    Conducted competitive analysis of leading design systems (Material Design, Ant Design, Chakra UI), synthesized best practices, and defined a token-first architecture strategy. Used AI to analyze hundreds of components across multiple systems, identifying patterns and anti-patterns.
                  </p>
                  <div className="text-sm text-muted-foreground">
                    <strong>Key decision:</strong> automated token validation, so the code cannot drift from the design tokens
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 2 */}
            <div className="bg-muted border border-primary/20 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">2</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-primary">Design & Prototyping (3 days)</h3>
                  <p className="text-muted-foreground mb-3">
                    Designed comprehensive token system (colors, typography, spacing, shadows) and created initial component library in Figma. Used AI to generate multiple design variations, allowing rapid exploration of different visual directions.
                  </p>
                  <div className="text-sm text-muted-foreground">
                    <strong>Output:</strong> 48 component designs with full token mapping
                  </div>
                </div>
              </div>
            </div>

            {/* Color System Screenshot */}
            <div className="my-8 rounded-lg overflow-hidden border border-primary/20">
              <img loading="lazy" 
                src={`${import.meta.env.BASE_URL}saas-ds-colors.webp`}
                alt="Dynamic brand colors with token system"
                className="w-full"
              />
              <div className="bg-muted px-4 py-3 text-sm text-muted-foreground">
                <strong className="text-primary">Dynamic Color System:</strong> Brand primary token automatically updates with presets while maintaining tonal relationships
              </div>
            </div>

            {/* Phase 3 */}
            <div className="bg-muted border border-primary/20 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">3</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-primary">Development & Refinement (3 weeks)</h3>
                  <p className="text-muted-foreground mb-3">
                    Built production-ready React components with TypeScript, implementing atomic design principles. Used AI to generate component code, prop interfaces, and variant logic. Iteratively refined based on accessibility audits and visual regression tests.
                  </p>
                  <div className="text-sm text-muted-foreground">
                    <strong>Innovation:</strong> Created custom validation script that scans 63,813 lines of code to ensure 100% token compliance
                  </div>
                </div>
              </div>
            </div>

            {/* Icon Library Screenshot */}
            <div className="my-8 rounded-lg overflow-hidden border border-primary/20">
              <img loading="lazy" 
                src={`${import.meta.env.BASE_URL}saas-ds-icons.webp`}
                alt="Searchable icon browser with 34 professional icons"
                className="w-full"
              />
              <div className="bg-muted px-4 py-3 text-sm text-muted-foreground">
                <strong className="text-primary">Icon Browser:</strong> 34 professional icons, searchable by category, with copy-to-clipboard component names
              </div>
            </div>

            {/* Button Components Screenshot */}
            <div className="my-8 rounded-lg overflow-hidden border border-primary/20">
              <img loading="lazy" 
                src={`${import.meta.env.BASE_URL}saas-ds-buttons.webp`}
                alt="Button component variants showing semantic hierarchy"
                className="w-full"
              />
              <div className="bg-muted px-4 py-3 text-sm text-muted-foreground">
                <strong className="text-primary">Component Variants:</strong> Semantic button hierarchy (Primary, Secondary, Tertiary, Destructive) with size variants and icon combinations
              </div>
            </div>

            {/* Phase 4 */}
            <div className="bg-muted border border-primary/20 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">4</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-primary">Testing & QA (3 days)</h3>
                  <p className="text-muted-foreground mb-3">
                    Implemented comprehensive test suite with Playwright (17 E2E tests) and Vitest (6 unit tests). Used AI to generate test scenarios covering edge cases and accessibility requirements. Achieved 77% E2E coverage on complex components.
                  </p>
                  <div className="text-sm text-muted-foreground">
                    <strong>Quality Gate:</strong> Accessibility checks with axe-core
                  </div>
                </div>
              </div>
            </div>

            {/* Phase 5 */}
            <div className="bg-muted border border-primary/20 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                  <span className="text-primary font-bold text-xl">5</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 text-primary">Documentation (2 days)</h3>
                  <p className="text-muted-foreground mb-3">
                    Generated comprehensive Storybook documentation with 14-section standard for each component. Used AI to create usage examples, accessibility guidelines, and best practices. Documented architecture decisions and development workflows.
                  </p>
                  <div className="text-sm text-muted-foreground">
                    <strong>Standard:</strong> Every component includes Overview, Props, Examples, Accessibility, Testing, and more
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Deliverables */}
        <section className="mb-16">
          <h2 className="font-['Playfair_Display'] text-4xl font-bold mb-6">The Deliverables</h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-muted border border-border rounded-lg p-6">
              <h3 className="text-lg font-bold mb-4 text-primary">Component Library</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>48 production-ready components</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>63,813 lines of TypeScript/React code</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Zero 'any' types (100% type safety)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Atomic design architecture</span>
                </li>
              </ul>
            </div>

            <div className="bg-muted border border-border rounded-lg p-6">
              <h3 className="text-lg font-bold mb-4 text-primary">Token System</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>1,166+ token usages validated</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Token validation script</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>100% token compliance enforced</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Prevents governance drift</span>
                </li>
              </ul>
            </div>

            <div className="bg-muted border border-border rounded-lg p-6">
              <h3 className="text-lg font-bold mb-4 text-primary">Testing & Quality</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>17 E2E tests + 6 unit tests</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>9,566 lines of test code</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>77% E2E coverage (complex components)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Accessibility checks with axe-core</span>
                </li>
              </ul>
            </div>

            <div className="bg-muted border border-border rounded-lg p-6">
              <h3 className="text-lg font-bold mb-4 text-primary">Documentation</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Comprehensive Storybook site</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>14-section component standard</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>40+ context documents</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Architecture & workflow guides</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-primary/20 rounded-lg p-6">
            <h3 className="text-lg font-bold mb-4">Technology Stack</h3>
            <div className="flex flex-wrap gap-3">
              {['React 18', 'TypeScript', 'Vite', 'Storybook', 'Playwright', 'Vitest', 'axe-core', 'Tailwind CSS'].map(tech => (
                <span key={tech} className="px-4 py-2 bg-muted rounded-full text-sm text-muted-foreground">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* The Impact */}
        <section className="mb-16">
          <h2 className="font-['Playfair_Display'] text-4xl font-bold mb-6">The Impact</h2>
          
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-muted-foreground leading-relaxed">
              The automated token validation system is how the library keeps tokens and code in step.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-muted border border-border rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">48</div>
              <div className="text-sm font-medium text-foreground mb-3">Components</div>
              <p className="text-sm text-muted-foreground">
                Production-ready React components, with Storybook docs
              </p>
            </div>

            <div className="bg-muted border border-border rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">60%</div>
              <div className="text-sm font-medium text-foreground mb-3">Faster Development</div>
              <p className="text-sm text-muted-foreground">
                Product teams ship features significantly faster
              </p>
            </div>

            <div className="bg-muted border border-border rounded-lg p-6 text-center">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-sm font-medium text-foreground mb-3">Token Compliance</div>
              <p className="text-sm text-muted-foreground">
                Automated validation prevents governance drift
              </p>
            </div>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
            <h3 className="text-lg font-bold mb-3 text-primary">Business Value</h3>
            <p className="text-muted-foreground leading-relaxed">
              Beyond the immediate cost savings, this design system enables the organization to validate more product ideas in parallel, ship features faster, and maintain consistent quality across all digital properties. The automated governance system ensures the investment remains valuable over time, preventing the technical debt that typically accumulates in design systems.
            </p>
          </div>
        </section>

        {/* Lessons Learned */}
        <section className="mb-16">
          <h2 className="font-['Playfair_Display'] text-4xl font-bold mb-6">Lessons Learned</h2>
          
          <div className="space-y-6">
            <div className="bg-muted border-l-4 border-primary rounded-r-lg p-6">
              <h3 className="text-lg font-bold mb-2 text-primary">Automated Validation Pays for Itself</h3>
              <p className="text-muted-foreground">
                The custom token validation script proved to be one of the most valuable innovations. By automatically scanning the entire codebase and flagging non-compliant usage, it eliminates the manual governance burden that typically makes design systems expensive to maintain. 
              </p>
            </div>

            <div className="bg-muted border-l-4 border-primary rounded-r-lg p-6">
              <h3 className="text-lg font-bold mb-2 text-primary">AI Excels at Pattern-Based Work</h3>
              <p className="text-muted-foreground">
                Component development is highly pattern-based, making it ideal for AI augmentation. Once I established the architectural patterns and quality standards, AI could generate new components that perfectly matched the existing system. This allowed me to scale from 10 components to 48 without proportionally increasing time investment.
              </p>
            </div>

            <div className="bg-muted border-l-4 border-primary rounded-r-lg p-6">
              <h3 className="text-lg font-bold mb-2 text-primary">Documentation Quality Matters</h3>
              <p className="text-muted-foreground">
                The 14-section documentation standard for each component might seem excessive, but it dramatically improves adoption. Developers can quickly understand how to use components correctly, reducing support burden and preventing misuse. AI made it feasible to maintain this high documentation standard across all 48 components.
              </p>
            </div>

            <div className="bg-muted border-l-4 border-primary rounded-r-lg p-6">
              <h3 className="text-lg font-bold mb-2 text-primary">Replicability Across Projects</h3>
              <p className="text-muted-foreground">
                The workflow and tooling developed for this project are highly replicable. The same approach can be applied to any design system project, regardless of technology stack or visual design direction. That makes the methodology a repeatable capability applicable across an organization's portfolio, well beyond a one-off project.
              </p>
            </div>
          </div>
        </section>

        {/* Kinetic UI today */}
        <section className="mb-16 bg-muted border border-primary/20 rounded-lg p-8">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold mb-4">Kinetic UI today</h2>
          <p className="text-pretty text-muted-foreground leading-relaxed mb-6">
            Kinetic UI is now the design system behind my client work. When I start an engagement, I bring it in as the base: your brand goes into the design tokens first, the components read from those tokens, and the whole system is designed to WCAG&nbsp;AA.
          </p>
          <a
            href={KINETIC_UI_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-primary/40 text-primary font-semibold rounded-lg hover:bg-primary/10 transition-colors"
          >
            Visit kinetic-ui.com
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </section>

        {/* Signature themes (stills only; the signature code stays private) */}
        <section className="mb-16" aria-labelledby="signature-themes-title">
          <h2 id="signature-themes-title" className="font-['Playfair_Display'] text-3xl font-bold mb-4">
            The signature themes
          </h2>
          <p className="text-pretty text-muted-foreground leading-relaxed mb-8 max-w-2xl">
            Essential is the free base. For client work I bring one of three signature directions on top of it. The components and tokens stay the same, and the feel changes. These come with my engagements and aren't in the public&nbsp;package.
          </p>
          <div className="mb-6">
            <figure className="rounded-lg overflow-hidden border border-border bg-muted">
              <img
                loading="lazy"
                src={`${import.meta.env.BASE_URL}images/kinetic-ui-signature-precision.webp`}
                alt="A sample accounts screen in the Precision theme: stat cards, a renewals alert, status filters and an accounts table"
                width={1600}
                height={909}
                className="w-full h-auto"
              />
              <figcaption className="text-pretty px-4 py-3 text-sm text-muted-foreground">Precision, the signature default: sharp, quiet and&nbsp;fast.</figcaption>
            </figure>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <figure className="rounded-lg overflow-hidden border border-border bg-muted">
              <img
                loading="lazy"
                src={`${import.meta.env.BASE_URL}images/kinetic-ui-signature-atelier.webp`}
                alt="The same accounts screen in the Atelier theme, with a serif heading face and warmer surfaces"
                width={1200}
                height={712}
                className="w-full h-auto"
              />
              <figcaption className="text-pretty px-4 py-3 text-sm text-muted-foreground">Atelier on the same screen: editorial, warm and&nbsp;unhurried.</figcaption>
            </figure>
            <figure className="rounded-lg overflow-hidden border border-border bg-muted">
              <img
                loading="lazy"
                src={`${import.meta.env.BASE_URL}images/kinetic-ui-signature-kinetic.webp`}
                alt="The same accounts screen in the Kinetic theme, with rounder controls and bolder type"
                width={1200}
                height={712}
                className="w-full h-auto"
              />
              <figcaption className="text-pretty px-4 py-3 text-sm text-muted-foreground">Kinetic: bold, tactile and&nbsp;springy.</figcaption>
            </figure>
            <figure className="rounded-lg overflow-hidden border border-border bg-muted">
              <img
                loading="lazy"
                src={`${import.meta.env.BASE_URL}images/kinetic-ui-signature-precision-dark.webp`}
                alt="The same accounts screen in Precision, dark mode"
                width={1200}
                height={681}
                className="w-full h-auto"
              />
              <figcaption className="text-pretty px-4 py-3 text-sm text-muted-foreground">Precision in dark&nbsp;mode.</figcaption>
            </figure>
            <figure className="rounded-lg overflow-hidden border border-border bg-muted">
              <img
                loading="lazy"
                src={`${import.meta.env.BASE_URL}images/kinetic-ui-signature-precision-calm.webp`}
                alt="The same accounts screen in Precision with the Calm preset, in muted greens"
                width={1200}
                height={681}
                className="w-full h-auto"
              />
              <figcaption className="text-pretty px-4 py-3 text-sm text-muted-foreground">Precision with the Calm preset, made for wellness and care&nbsp;products.</figcaption>
            </figure>
          </div>
        </section>

        {/* Live Essential demo */}
        <section className="mb-16" aria-labelledby="essential-demo-title">
          <h2 id="essential-demo-title" className="font-['Playfair_Display'] text-3xl font-bold mb-4">
            Try the free theme
          </h2>
          <p className="text-pretty text-muted-foreground leading-relaxed mb-8 max-w-2xl">
            This is Essential, the free theme that ships with Kinetic UI, running live on this page. Pick a preset, switch to dark mode or tighten the density. The components stay the same, and only the tokens&nbsp;change.
          </p>
          <Suspense
            fallback={
              <div className="rounded-lg border border-border bg-muted p-8 text-sm text-muted-foreground">
                Loading the demo
              </div>
            }
          >
            <KineticEssentialDemo />
          </Suspense>
        </section>

        {/* CTA */}
        <section className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-primary/20 rounded-lg p-8 text-center">
          <h2 className="font-['Playfair_Display'] text-3xl font-bold mb-4">
            A design system about to get funded
          </h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Before you commit a year of budget to it, I can help you decide what it has to prove first and what a first version should include.
          </p>
          <Link href="/contact?intent=consulting" className="inline-block px-8 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-lg transition-colors cursor-pointer">
              Talk through your product bet
          </Link>
        </section>
      </div>
    </div>
  );
};

export default CaseStudySaas;

