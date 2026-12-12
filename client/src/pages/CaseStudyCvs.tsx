import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import HeroImage from "@/components/HeroImage";
import PageSeo from "@/components/PageSeo";

const CASE_STUDY_PATH = "/case-study/cvs-aetna";
const CASE_STUDY_TITLE = "CVS / Aetna Case Study | Ryan Winzenburg";
const CASE_STUDY_DESCRIPTION =
  "Enterprise UX and design systems work across CVS and Aetna digital product domains.";
const CASE_STUDY_OG_IMAGE = "/project-cvs-aetna-hero.webp";

const caseStudyJsonLd: Record<string, unknown>[] = [
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://winzenburg.com/" },
      { "@type": "ListItem", position: 2, name: "Work", item: "https://winzenburg.com/work" },
      { "@type": "ListItem", position: 3, name: "CVS / Aetna", item: "https://winzenburg.com/case-study/cvs-aetna" },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    headline: "CVS / Aetna Case Study",
    description: CASE_STUDY_DESCRIPTION,
    url: "https://winzenburg.com/case-study/cvs-aetna",
    image: "https://winzenburg.com/project-cvs-aetna-hero.webp",
  },
];

export default function CaseStudyCvs() {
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
      <section className="studio-case-hero relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <HeroImage
            src="/project-cvs-aetna-hero.webp"
            alt="CVS Aetna Health Insurance"
            sizes="100vw"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">
              Traditional UX · Research · 2018-2020
            </div>
            <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">
              CVS/Aetna: Health Insurance Apps
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground">
              Health insurance apps for 39M+ users, reorganized around how members think during the Aetna merger. Task success went from below 50% in some areas to over 90%.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Stats */}
      <section className="py-12 border-b border-border/40">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl">
            <div>
              <div className="text-sm font-semibold text-muted-foreground mb-2">Client</div>
              <div className="text-2xl font-bold">CVS/Aetna</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-muted-foreground mb-2">Project Type</div>
              <div className="text-2xl font-bold">Research</div>
            </div>
            <div>
              <div className="text-sm font-semibold text-muted-foreground mb-2">Year</div>
              <div className="text-2xl font-bold">2018-2020</div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Statement */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8">Problem Statement</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-xl leading-relaxed text-muted-foreground">
                Aetna is a large healthcare organization with hundreds of medical experts and insurance specialists. Over time, the consumer-facing website and mobile applications began to reflect how these experts viewed healthcare and insurance rather than the customer's understanding of their services. This impacted user satisfaction with the service by making <strong>critical health information and tools hard to understand, find, and use</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Objective */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8">The Objective</h2>
            <div className="prose prose-lg max-w-none">
              <p className="text-xl leading-relaxed text-muted-foreground">
                Restructure the web and mobile applications to mirror a customer's perspective of insurance and health care to help users successfully find and complete tasks. <strong>Customer success leads to healthier outcomes and cost savings for members</strong>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The Approach */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-12">The Approach</h2>
            
            <div className="space-y-12">
              {/* Phase 1 */}
              <div className="border-l-4 border-primary/40 pl-8">
                <h3 className="text-2xl font-bold mb-4">1. Explore the problem</h3>
                <p className="text-muted-foreground mb-6">
                  My goal was to understand the issue rather than merely assuming it. It involves speaking to and spending time with people who are affected by the issues.
                </p>
                <div className="bg-card border border-border/40 rounded-lg p-6">
                  <div className="text-sm font-semibold mb-4">Discovery methods on this project included:</div>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Stakeholder interviews</li>
                    <li>• Customer interviews</li>
                    <li>• Conversations with support</li>
                    <li>• Review analytics</li>
                    <li>• Competitive analysis</li>
                    <li>• Studying analogous products</li>
                    <li>• Heuristic evaluations</li>
                    <li>• Content audit</li>
                  </ul>
                </div>
              </div>

              {/* Phase 2 */}
              <div className="border-l-4 border-primary/40 pl-8">
                <h3 className="text-2xl font-bold mb-4">2. Decide what to work on</h3>
                <p className="text-muted-foreground mb-6">
                  The insights gathered from the discovery phase can help to define the challenge in a different way.
                </p>
                <div className="bg-card border border-border/40 rounded-lg p-6">
                  <div className="text-sm font-semibold mb-4">Definition methods used on this project included:</div>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Product workshops</li>
                    <li>• Design studio workshops</li>
                    <li>• Concept model alignment (working with health insurance SMEs)</li>
                    <li>• User research on task completion expectations</li>
                  </ul>
                </div>
              </div>

              {/* Aetna Domains Visualization Screenshot */}
              <div className="my-8 rounded-lg overflow-hidden border border-border/20">
                <img loading="lazy" 
                  src={`${import.meta.env.BASE_URL}cvs-aetna-domains.webp`}
                  alt="Aetna information architecture domains visualization"
                  className="w-full"
                />
                <div className="bg-card px-4 py-3 text-sm text-muted-foreground">
                  <strong className="text-foreground">Information Architecture Domains:</strong> Restructured content organization to mirror customer mental models rather than internal organizational structure
                </div>
              </div>

              {/* Phase 3 */}
              <div className="border-l-4 border-primary/40 pl-8">
                <h3 className="text-2xl font-bold mb-4">3. Test potential solutions</h3>
                <p className="text-muted-foreground mb-6">
                  Give different answers to the clearly defined problem, seeking inspiration from elsewhere and co-designing with a range of different people.
                </p>
                <div className="bg-card border border-border/40 rounded-lg p-6">
                  <div className="text-sm font-semibold mb-4">Development methods and deliverables used on this project included:</div>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Lean MVPs</li>
                    <li>• Sitemaps</li>
                    <li>• Tree tests</li>
                    <li>• Workflow diagrams</li>
                    <li>• Lo-fi sketches</li>
                    <li>• Mid-fi prototypes</li>
                    <li>• Usability tests</li>
                    <li>• Solution tests</li>
                    <li>• Competitive/comparative analysis of popular mobile apps</li>
                    <li>• Design Studio workshop for rough concepts</li>
                  </ul>
                </div>
              </div>

              {/* Phase 4 */}
              <div className="border-l-4 border-primary/40 pl-8">
                <h3 className="text-2xl font-bold mb-4">4. Refine final solution</h3>
                <p className="text-muted-foreground mb-6">
                  Testing out different solutions at small-scale, rejecting those that will not work and improving the ones that will.
                </p>
                <div className="bg-card border border-border/40 rounded-lg p-6">
                  <div className="text-sm font-semibold mb-4">Delivery methods and deliverables used on this project include:</div>
                  <ul className="space-y-2 text-muted-foreground">
                    <li>• Type scale</li>
                    <li>• Design patterns</li>
                    <li>• Mock-ups</li>
                    <li>• Critiques</li>
                    <li>• Annotated designs</li>
                    <li>• Analytics</li>
                    <li>• A/B tests</li>
                    <li>• Moderated and unmoderated usability tests</li>
                  </ul>
                </div>
              </div>

              {/* Top Tasks Screenshot */}
              <div className="my-8 rounded-lg overflow-hidden border border-border/20">
                <img loading="lazy" 
                  src={`${import.meta.env.BASE_URL}cvs-top-tasks.webp`}
                  alt="Top tasks analysis showing 50% task completion baseline"
                  className="w-full"
                />
                <div className="bg-card px-4 py-3 text-sm text-muted-foreground">
                  <strong className="text-foreground">Top Tasks Analysis:</strong> Identified critical user tasks with 50% baseline completion rate, which improved to 90% after restructuring
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Outcome */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8">The Outcome</h2>
            <div className="bg-card border-2 border-primary/40 rounded-lg p-8 mb-8">
              <div className="text-center">
                <div className="text-5xl font-bold text-primary mb-4">50% → 90%</div>
                <div className="text-xl text-muted-foreground">Success Rate Improvement</div>
              </div>
            </div>
            <div className="prose prose-lg max-w-none">
              <p className="text-xl leading-relaxed text-muted-foreground">
                By the end of the research, workshops, and user research we had a solution that worked much better for the user and the business. Success rates went from <strong>below 50% in some parts of the application to over 90%</strong>. This was a dramatic improvement in delivering value to the customer at the end of the process.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Key Learnings */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-8">Key Learnings</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-card border border-border/40 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Customer Perspective Matters</h3>
                <p className="text-muted-foreground">
                  Applications must reflect how customers think about services, not how internal experts organize information.
                </p>
              </div>
              <div className="bg-card border border-border/40 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Cross-functional Collaboration</h3>
                <p className="text-muted-foreground">
                  Working with SMEs, stakeholders, and customers throughout the process ensures alignment and buy-in.
                </p>
              </div>
              <div className="bg-card border border-border/40 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Iterative Testing</h3>
                <p className="text-muted-foreground">
                  Multiple rounds of usability testing at different fidelities helped refine the solution before major investment.
                </p>
              </div>
              <div className="bg-card border border-border/40 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-3">Measurable Impact</h3>
                <p className="text-muted-foreground">
                  Tracking success rates before and after demonstrated clear ROI and validated the design decisions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6">
              An app built around your org chart
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Members could not find what they needed because the product mirrored how experts organize insurance. If your customers are getting lost in a similar way, tell me what you are seeing.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="outline" size="lg" asChild>
                <Link href="/work">Back to Work</Link>
              </Button>
              <Button size="lg" asChild>
                <Link href="/contact?intent=consulting">Talk through your product bet</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

