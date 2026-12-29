import { Link } from "wouter";

import { brandFacts } from "@/lib/brandFacts";
import { CALENDLY_URL, trackCalendlyClick } from "@/lib/calendly";

const AUTHOR_NAME = brandFacts.person.legalName;
const AUTHOR_TITLE = brandFacts.person.jobTitle;
const AUTHOR_BLURB =
  "Ryan Winzenburg is a Product and AI Partner for enterprise B2B teams. He helps product leaders test a product idea, AI features included, with real customers before the build is funded, and writes about AI-enabled delivery and operating models from 25 years of product work.";

/**
 * Visible E-E-A-T author block for every article.
 * Keep bio wording aligned with /about (Brand Hub) / brand-facts.json / LinkedIn.
 *
 * The avatar is the RW monogram rather than an image. The illustration this
 * previously used is not a photograph of the author, so presenting it as one
 * with a descriptive alt was misleading.
 */
export default function ArticleAuthorBio() {
  return (
    <>
      <aside
        className="mt-12 rounded-sm border border-border bg-background px-5 py-5 text-foreground sm:px-6"
        aria-label="Next step"
      >
        <p className="text-sm leading-relaxed text-muted-foreground">
          Testing a product idea before you fund it?{" "}
          <Link
            href="/consulting#product-validation"
            className="font-medium text-primary underline underline-offset-2 transition-colors hover:text-primary/80"
          >
            See Product Validation
          </Link>
          {" · "}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackCalendlyClick("Book a strategy call", {
                placement: "article-author-bio",
                service: "product-validation",
              })
            }
            className="font-medium text-primary underline underline-offset-2 transition-colors hover:text-primary/80"
          >
            Book a strategy call
          </a>
        </p>
      </aside>
      <aside
        className="mt-10 border-t border-border/60 pt-8"
        aria-label={`About the author, ${AUTHOR_NAME}`}
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <span
            aria-hidden="true"
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 font-display text-xl font-semibold text-primary"
          >
            RW
          </span>
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.1em] text-muted-foreground">
              Written by
            </p>
            <p className="text-lg font-semibold leading-snug text-foreground">
              {AUTHOR_NAME}
            </p>
            <p className="mb-3 mt-1 text-sm text-muted-foreground">{AUTHOR_TITLE}</p>
            <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
              {AUTHOR_BLURB}{" "}
              <Link
                href="/about"
                className="text-primary underline underline-offset-2 transition-colors hover:text-primary/80"
              >
                About / Brand Hub
              </Link>
              {" · "}
              <a
                href="https://www.linkedin.com/in/rwinzenburg/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-2 transition-colors hover:text-primary/80"
              >
                LinkedIn
              </a>
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
