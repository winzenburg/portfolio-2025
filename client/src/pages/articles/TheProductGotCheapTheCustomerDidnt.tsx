import { ArrowLeft } from "lucide-react";
import NewsletterSignup from "@/components/NewsletterSignup";
import ArticleAuthorBio from "@/components/ArticleAuthorBio";
import ResponsiveNav from "@/components/ResponsiveNav";
import { Link } from "wouter";
import { Helmet } from "react-helmet-async";
import HeroImage from "@/components/HeroImage";
import CustomerCostMapDiagram from "@/components/CustomerCostMapDiagram";

const HERO_ALT =
  "A founder in a cobalt coat stands beside a blue machine stacked high with cream boxes on a dark ridge, while a winding cream path leads past five red-flagged gates toward a buyer pausing on the opposite hill.";

export default function TheProductGotCheapTheCustomerDidnt() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="articles" />

      <Helmet>
        <title>The Product Got Cheap. The Customer Didn't. | Ryan Winzenburg</title>
        <meta
          name="description"
          content="That speed is good news. It also hides a problem, because the part of the business that decides whether anyone pays has not gotten any cheaper."
        />
        <meta property="og:title" content="The Product Got Cheap. The Customer Didn't." />
        <meta
          property="og:description"
          content="That speed is good news. It also hides a problem, because the part of the business that decides whether anyone pays has not gotten any cheaper."
        />
        <meta property="og:url" content="https://winzenburg.com/articles/the-product-got-cheap-the-customer-didnt" />
        <meta property="og:image" content="https://winzenburg.com/images/articles/the-product-got-cheap-the-customer-didnt-hero.webp" />
        <meta property="og:image:alt" content={HERO_ALT} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:image" content="https://winzenburg.com/images/articles/the-product-got-cheap-the-customer-didnt-hero.webp" />
        <meta name="twitter:image:alt" content={HERO_ALT} />
        <link rel="canonical" href="https://winzenburg.com/articles/the-product-got-cheap-the-customer-didnt" />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: "The Product Got Cheap. The Customer Didn't.",
          description: "That speed is good news. It also hides a problem, because the part of the business that decides whether anyone pays has not gotten any cheaper.",
          author: {
            "@type": "Person",
            name: "Ryan Winzenburg",
            jobTitle: "Product and AI Partner",
            url: "https://winzenburg.com",
          },
          datePublished: "2026-12-21",
          url: "https://winzenburg.com/articles/the-product-got-cheap-the-customer-didnt",
          image: "https://winzenburg.com/images/articles/the-product-got-cheap-the-customer-didnt-hero.webp",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://winzenburg.com/articles/the-product-got-cheap-the-customer-didnt" },
          publisher: { "@id": "https://winzenburg.com/#organization" },
        })}</script>
      </Helmet>

      <article className="pt-10 pb-16 md:pt-14">
        <div className="container mx-auto px-6 max-w-4xl">
          <Link href="/articles" className="inline-flex items-center gap-2 text-primary hover:text-primary transition-colors mb-8">
              <ArrowLeft className="w-4 h-4" />
              Back to Articles
          </Link>

          <div className="mb-12 rounded-lg overflow-hidden">
            <HeroImage
              src="/images/articles/the-product-got-cheap-the-customer-didnt-hero.webp"
              alt={HERO_ALT}
              sizes="100vw"
              className="w-full h-auto"
            />
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
            <span>December 21, 2026</span>
            <span>•</span>
            <span>6 min read</span>
          </div>

          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              The Product Got Cheap. The Customer Didn't.
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed">
              That speed is good news. It also hides a problem, because the part of the business that decides whether anyone pays has not gotten any cheaper.
            </p>
          </div>

          <div className="prose prose-lg max-w-none [&_p]:mb-6 [&_p:last-child]:mb-0 [&_blockquote]:my-8 [&_blockquote:last-child]:mb-0">

            <p className="text-muted-foreground leading-relaxed mb-6">
              A few years ago, getting a working product in front of people meant months of engineering, a budget, and usually a team. Today a founder can describe a screen to an AI coding tool in plain English and have something clickable before lunch. People call this vibe coding, and whatever you think of the name, the change underneath it is real. Prototypes, landing pages, internal tools and first versions of real products now take days or weeks where they used to take quarters.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              I feel this in my own work. I can stand up a page, an offer, a scorecard or a working prototype far faster than I could a few years ago. Foundpath, my product of guided interviews and workbooks for finding meaningful work, went from idea to launch in about 3 months instead of a year.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              That speed is good news. It also hides a problem, because the part of the business that decides whether anyone pays has not gotten any cheaper.
            </p>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              Building Got Cheap
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              The cost of building dropped for reasons most founders already know. AI coding assistants write and fix code. Design tools and component libraries cut the time to a decent interface. Hosting, payments, email and analytics come as services you switch on. A solo founder can now do work that used to need a small team.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              You can see the result in how many new products launch looking polished on day one, and in how quickly competitors show up once an idea catches on. When building is cheap, building stops being the thing that separates one company from another.
            </p>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              What Stayed Expensive
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              A customer still pays in more than money. They pay in attention, because they have to notice you among everything else competing for their time. They pay in trust, because handing a stranger their data, their money or their reputation carries a cost they feel even if they can't name it. They pay in switching, because leaving the tool or habit they already use takes effort and carries risk. And they pay in effort, because learning something new is work.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              None of those costs fell when build costs did. If anything, some went up. When every category fills with new products that all look credible, buyers get more careful about who they believe. An unknown brand with a great product still starts at zero trust.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              I've watched this in my own projects, and the pattern is consistent enough that I started writing it down.
            </p>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              Four Builds, One Gap
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">winzenburg.com.</strong> My consulting practice is the clearest case. Putting up pages, writing offers, building a scorecard and shipping prototypes is quick now. The slow part is earning the trust of busy leaders who get pitched every day, and turning the people who visit the site into real conversations. A better page helps a little. A reason to believe me helps a lot more.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Foundpath.</strong> Getting from idea to launch in about 3 months instead of a year was a big change in what's possible for one person. Once it was live, though, the bottleneck turned out to be closing the trust and credibility gap that comes with being an unknown brand. More features wouldn't close it. The product was ready well before the market had a reason to trust it.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Winzinvest.</strong> Building investment software got dramatically faster too. Earning credibility and distribution is a different story, because the buyers are skeptical by training and the market is regulated. A serious buyer there decides to trust you on their own schedule, and faster building doesn't move that schedule.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Camp Luxe.</strong> Rebuilding a direct-booking hospitality site, along with a partner directory for hosts, is now a fast sprint. The real work comes after: earning organic demand, and giving travelers and hosts a reason to trust an independent brand over the incumbents they already know. The site can be finished long before anyone chooses it.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Four different businesses, and the same shape every time: the build moved fast while the customer kept moving at the old speed.
            </p>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              The Customer Cost Map
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              The Customer Cost Map is a way to see what a customer actually pays to choose you, so you can spend your time on the cost that is holding them back. It has five costs.
            </p>

            <CustomerCostMapDiagram />

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Attention.</strong> Does the right person ever see you, and do they understand what you do in a few seconds? If they never arrive, or arrive and leave confused, nothing else on the map matters yet.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Trust.</strong> Do they believe you can do what you say, and that you'll still be around to do it? Trust comes from evidence: work they can look at, people they recognize, clear answers to the questions they're too polite to ask.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Switching.</strong> What do they give up by leaving what they use now? That includes the old tool, the spreadsheet, the agency, or doing nothing. Switching costs are often invisible to the founder and obvious to the buyer.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Risk.</strong> What happens to them if this goes wrong? For a leader buying consulting or software, a bad choice can cost budget, credibility or a job. The bigger the downside they see, the more proof they need.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Effort.</strong> How much work is it to start, learn and get value? Every form field, setup step and unclear instruction adds to the price.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Most founders can name their price in dollars. Few can name these five costs from the customer's side, and those are usually the ones that decide the sale.
            </p>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              How to Use the Map
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Step 1: Write down what the customer has to give up.</strong> Take one specific buyer, not a segment. Go through the five costs and write, in their words as far as you can, what choosing you would cost them. Talk to a few real people if you can. Guessing is fine to start, as long as you mark it as a guess.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Step 2: Find the most expensive cost.</strong> One or two of the five will stand out. For an unknown brand, it's often trust. For a product that replaces a familiar habit, it's often switching. For a busy executive, it may be effort. Write the top cost down where you'll see it.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Step 3: Spend the saved build time on that cost.</strong> This is where the cheap build pays off. The weeks you no longer spend on code can go to the cost you found. If it's trust, show real work, publish how you think, and make it easy to see who is behind the product. If it's attention, go where the buyer already spends time instead of waiting for them to find you. If it's switching, make the move smaller, with a first step that asks for little. If it's risk, offer a smaller, fixed first engagement so a wrong choice costs less. If it's effort, cut steps until starting feels easy.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Step 4: Measure commitment instead of output.</strong> Count the things a customer does that cost them something: a reply, a call booked, a trial they finish, a referral, a renewal. Features shipped, pages built and posts published measure your effort. Customer commitment measures theirs.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Then repeat. Once the top cost comes down, the next one shows up, and the map tells you where to look.
            </p>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              Where Founders Go Wrong
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              The most common mistake is answering a customer problem with more product. Traffic is low, so we build a feature. Nobody books a call, so we redesign the page. Those are build tasks, and build tasks feel productive because you can finish them. The customer costs take longer and have no obvious finish line, which is exactly why they're easy to avoid.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Another mistake is treating launch as the finish line. Launch is the moment the customer costs start to matter. Before launch, nobody has to trust you. After launch, everyone who might buy has to.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              A third is copying the speed of other founders' builds without seeing the slow work behind their customers. A product can go from idea to live in weeks and still take a long time to earn its first committed customers. Both can be true, and the second one decides whether the business works.
            </p>

            <h2 className="text-3xl font-bold text-foreground mt-12 mb-6">
              What I'd Do on Monday
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Pick the one buyer you most want to win. Write the five costs from their side, and circle the one that costs them the most. Then take the time your AI tools saved you this month and put it there, whether that's showing your work, going where buyers already are, or making the first step smaller. Keep building, because building is cheap now. The customer still costs what a customer costs, and that's where the saved time belongs.
            </p>
          </div>

          <ArticleAuthorBio />
          <NewsletterSignup />
        </div>
      </article>
    </div>
  );
}
