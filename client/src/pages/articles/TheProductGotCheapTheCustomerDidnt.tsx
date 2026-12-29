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

const ARTICLE_DESCRIPTION =
  "Building got cheap. The customer didn't. Attention, trust and commitment still take time, and those costs are cheapest to lower before the real build.";

export default function TheProductGotCheapTheCustomerDidnt() {
  return (
    <div className="min-h-screen bg-background">
      <ResponsiveNav currentPage="articles" />

      {/* Literal strings here: generate-indexable-html.mjs reads these tags from source and can't resolve constants. */}
      <Helmet>
        <title>The Product Got Cheap. The Customer Didn't. | Ryan Winzenburg</title>
        <meta name="description" content="Building got cheap. The customer didn't. Attention, trust and commitment still take time, and those costs are cheapest to lower before the real build." />
        <meta property="og:title" content="The Product Got Cheap. The Customer Didn't." />
        <meta property="og:description" content="Building got cheap. The customer didn't. Attention, trust and commitment still take time, and those costs are cheapest to lower before the real build." />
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
          description: ARTICLE_DESCRIPTION,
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
            <span>8 min read</span>
          </div>

          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-medium text-foreground mb-6 leading-tight">
              The Product Got Cheap. The Customer Didn't.
            </h1>

            <p className="text-xl text-muted-foreground leading-relaxed">
              {ARTICLE_DESCRIPTION}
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

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6">
              Building Got Cheap
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              The cost of building dropped for reasons most founders already know. AI coding assistants write and fix code. Design tools and component libraries cut the time to a decent interface. Hosting, payments, email and analytics come as services you switch on. New products launch looking polished on day one, and competitors show up quickly once an idea catches on. When building is cheap, building stops being the thing that separates one company from another.
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6">
              What Stayed Expensive
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              A customer still pays in more than money. They pay in attention, because they have to notice you among everything else competing for their time. They pay in trust, because handing a stranger their data, their money or their reputation carries a cost they feel even if they can't name it. They pay in switching, because leaving the tool or habit they already use takes effort and carries risk. And they pay in effort, because learning something new is work.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              None of those costs fell when build costs did. If anything, some went up. When every category fills with new products that all look credible, buyers get more careful about who they believe. An unknown brand with a great product still starts at zero trust.
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6">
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
              <strong className="text-foreground">Camp Luxe.</strong> Rebuilding a direct-booking hospitality site, along with a partner directory for hosts, is now a fast sprint. The real work comes after: earning organic demand, and giving travelers and hosts a reason to trust an independent brand over the incumbents they already know.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Four different businesses, and the same shape every time: the build moved fast while the customer kept moving at the old speed.
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6">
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
              If you know Jobs to Be Done, two of these will look familiar. Bob Moesta and Chris Spiek describe four forces behind every switch: the push of a bad situation and the pull of a better one move a buyer, while anxiety about the new choice and the habit of the old one hold them back. Risk is that anxiety, and switching is that habit. Founders pour their effort into pull. The sale usually turns on the other two.
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6">
              Start Before the Real Build
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              In each of the four builds above, most of the customer work came after the build. That raises a question I'm still working through. The old playbook put a big research phase up front, because building was expensive and every wasted month burned runway. Now that a working prototype takes a weekend, does that order still hold? Maybe it's better to build something concrete first, since people react more honestly to a real thing than to a hypothetical, and learn from there.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              My working answer is that research didn't move after the build. It merged with it, and the prototype became the research tool. The old way was research, then build. The new way looks more like a tight loop: start with a hunch, make the cheapest real thing that tests it, watch what people do, and repeat. The catch is that cheap builds make it easy to build the wrong thing fast and then fall in love with it. So the loop still needs a sharp question going in: who is this for, and what pain am I betting on? And the scarce resource is still the customer's attention, along with their willingness to try something and tell you the truth.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              I don't think that's the final word, but it changes how I read the classic customer development tools. They fit inside the loop, and they lower the customer costs before you commit to the real build.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Interview about the past, not the future.</strong> Rob Fitzpatrick's <em>The Mom Test</em> rests on one rule: ask about specifics in the past instead of opinions about the future. "Would you use this?" gets a polite yes. "When did this last happen, and what did you do about it?" tells you whether the problem costs them anything today, and what they use now, which is your switching cost. When you hear "I would" or "I might," steer back to what they actually did. If you've built a prototype, bring it, but keep asking what they did, not whether they like it.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Sell it before you build it.</strong> A paid pre-order or a deposit tests trust and risk at once, because the buyer has to believe you to say yes. A ship date and a refund promise keep the downside small. I'm doing this myself with two small kits that open for pre-order before they're finished, each page stating a ship date and a refund promise.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Do it by hand first.</strong> A concierge first version delivers the outcome by hand to the first few customers. In <em>The Lean Startup</em>, Eric Ries tells how Food on the Table made shopping lists by hand for its first customers before writing the software. You carry the effort instead of the customer, and you learn which parts are worth automating.
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6">
              How to Use the Map
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Step 1: Write down what the customer has to give up.</strong> Take one specific buyer, not a segment. Go through the five costs and write, in their words as far as you can, what choosing you would cost them. Base it on what they told you they did, not what they said they would do. Guessing is fine to start, as long as you mark it as a guess.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Step 2: Find the most expensive cost.</strong> One or two of the five will stand out. For an unknown brand, it's often trust. For a product that replaces a familiar habit, it's often switching. For a busy executive, it may be effort. Write the top cost down where you'll see it.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Step 3: Spend the saved build time on that cost.</strong> The weeks you no longer spend on code can go to the cost you found. If it's trust, show real work, publish how you think, and make it easy to see who is behind the product. If it's attention, go where the buyer already spends time instead of waiting for them to find you. If it's switching, make the move smaller, or do the migration for them: move their data, rebuild their spreadsheet, set it up the way they work. If it's risk, make the first step reversible, with a fixed-fee first engagement or a refund promise, so a wrong choice costs little. If it's effort, cut steps until starting feels easy.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              <strong className="text-foreground">Step 4: Climb the commitment ladder.</strong> Fitzpatrick judges a customer conversation by whether it ends in commitment, meaning the buyer gives up something they value: time, reputation or money. Treat those as rungs. Time is a follow-up meeting or a trial they finish. Reputation is an introduction to their boss or a peer, or a quote you can use. Money is a deposit, a pre-order or a signed order. Ask for the next rung every time, and count how many buyers climbed one this month. Even a no tells you which cost is too high. Features shipped and pages built measure your effort. The ladder measures theirs.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Then repeat. Once the top cost comes down, the next one shows up, and the map tells you where to look.
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6">
              Where Teams Go Wrong
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              The most common mistake is answering a customer problem with more product. Traffic is low, so we build a feature. Nobody books a call, so we redesign the page. Those are build tasks, and build tasks feel productive because you can finish them. The customer costs take longer and have no obvious finish line, which is exactly why they're easy to avoid.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Large product teams make the same mistake at a bigger scale. When adoption is flat, the roadmap fills with more features, because features are the work the team knows how to plan, staff and finish. The customer's cost to switch or to trust the new thing stays exactly where it was.
            </p>

            <p className="text-muted-foreground leading-relaxed mb-6">
              The other is waiting until launch to start. Launch is when the customer costs become impossible to ignore, but they were there the whole time, and they were cheaper to work on before.
            </p>

            <h2 className="text-3xl font-medium text-foreground mt-12 mb-6">
              What I'd Do on Monday
            </h2>

            <p className="text-muted-foreground leading-relaxed mb-6">
              Pick the one buyer you most want to win. Before you build the next feature, talk to a few people like them about the last time they had the problem. Write the five costs from their side, circle the one that costs them the most, and ask for one rung of commitment that tests it. Then take the time your AI tools saved you this month and put it there. Keep building, because building is cheap now. The customer still costs what a customer costs, and that's where the saved time belongs.
            </p>
          </div>

          <ArticleAuthorBio />
          <NewsletterSignup />
        </div>
      </article>
    </div>
  );
}
