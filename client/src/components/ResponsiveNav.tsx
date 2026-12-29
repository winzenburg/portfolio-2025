import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import ArticleChrome from "@/components/ArticleChrome";
import ThemeToggle from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { CALENDLY_URL, trackCalendlyClick } from "@/lib/calendly";
import { CLIENT_PORTAL_LABEL, CLIENT_PORTAL_URL } from "@/lib/client-portal";
import { cn } from "@/lib/utils";

interface ResponsiveNavProps {
  /** Key of the current page, used for the active indicator. */
  currentPage?: string;
}

interface NavItem {
  label: string;
  href: string;
  /** `currentPage` values that should light this item up. */
  matches: string[];
}

/**
 * Approved IA:
 *   Work · Consulting · Writing · About · Book a call (CTA)
 *
 * Contact stays in the footer and beside final page CTAs.
 * Demoted to footer: How it works, Gallery, Resources, Brand Hub.
 * Writing maps to /articles; Consulting maps to /consulting (Services page).
 * Client login sits beside Book a call, and only once the portal's address is set. Between 768 and
 * 1023 pixels the row is full, so there it's in the footer only.
 */
const NAV_ITEMS: NavItem[] = [
  { label: "Work", href: "/work", matches: ["work"] },
  {
    label: "Consulting",
    href: "/consulting",
    matches: ["services", "consulting", "assessment"],
  },
  { label: "Writing", href: "/articles", matches: ["articles", "resources"] },
  { label: "About", href: "/about", matches: ["about"] },
];

export default function ResponsiveNav({ currentPage }: ResponsiveNavProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();
  const headerRef = useRef<HTMLElement>(null);
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const [indicator, setIndicator] = useState<{
    x: number;
    width: number;
  } | null>(null);

  // Publish header height as --nav-height so pages can offset sticky chrome.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const publish = () => {
      document.documentElement.style.setProperty(
        "--nav-height",
        `${header.offsetHeight}px`
      );
    };
    publish();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", publish);
      return () => window.removeEventListener("resize", publish);
    }
    const observer = new ResizeObserver(publish);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  // Close mobile menu on route change.
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (item: NavItem) =>
    currentPage !== undefined && item.matches.includes(currentPage);

  useEffect(() => {
    const nav = desktopNavRef.current;
    if (!nav) return;

    const place = () => {
      const active = nav.querySelector<HTMLElement>('[aria-current="page"]');
      if (!active) {
        setIndicator(null);
        return;
      }
      const parent = nav.getBoundingClientRect();
      const box = active.getBoundingClientRect();
      const inset = 12;
      setIndicator({
        x: box.left - parent.left + inset,
        width: Math.max(0, box.width - inset * 2),
      });
    };

    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [location, currentPage]);

  return (
    <header
      ref={headerRef}
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-200",
        isScrolled
          ? "border-border bg-background/95 backdrop-blur-sm"
          : "border-border/60 bg-background"
      )}
    >
      <div className="container py-3 md:py-3.5">
        <nav
          className="flex items-center justify-between gap-3"
          aria-label="Primary"
        >
          {/* Wordmark */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Ryan Winzenburg, home${currentPage === "home" ? " (current page)" : ""}`}
            aria-current={currentPage === "home" ? "page" : undefined}
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center border border-input font-display text-xs tracking-[0.12em] text-foreground"
            >
              RW
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-foreground md:text-lg">
              Ryan Winzenburg
            </span>
          </Link>

          {/* Desktop nav + Book a call */}
          <div className="hidden items-center gap-1 md:flex">
            <div
              ref={desktopNavRef}
              className="relative flex items-center gap-0.5"
            >
              {NAV_ITEMS.map(item => {
                const active = isActive(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative rounded-sm px-3 py-2 text-sm font-medium transition-colors duration-200",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
                      active
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <span
                aria-hidden="true"
                className="nav-indicator pointer-events-none absolute bottom-1 left-0 h-px bg-clay"
                style={
                  indicator
                    ? {
                        width: indicator.width,
                        transform: `translateX(${indicator.x}px)`,
                      }
                    : { width: 0, opacity: 0 }
                }
              />
            </div>
            {CLIENT_PORTAL_URL ? (
              <a
                href={CLIENT_PORTAL_URL}
                className="ml-2 hidden whitespace-nowrap rounded-sm px-3 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 lg:inline-flex"
              >
                {CLIENT_PORTAL_LABEL}
              </a>
            ) : null}
            <ThemeToggle className="ml-1 lg:ml-2" />
            <Button size="sm" className="ml-1 lg:ml-2" asChild>
              <a
                href={CALENDLY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackCalendlyClick("Book a call", { placement: "header" })
                }
              >
                Book a call
              </a>
            </Button>
          </div>

          {/* Look switch and menu, on phones */}
          <div className="flex items-center md:hidden">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMenuOpen(open => !open)}
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-md text-muted-foreground transition-colors",
                "hover:bg-muted hover:text-foreground"
              )}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        {isMenuOpen ? (
          <div
            id="mobile-menu"
            className="mt-3 border-t border-border/60 pt-3 pb-2 md:hidden"
          >
            <ul className="flex flex-col">
              {NAV_ITEMS.map(item => {
                const active = isActive(item);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-sm px-1 py-3 text-base font-medium transition-colors",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        active
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "h-4 w-px rounded-full transition-colors",
                          active ? "bg-primary" : "bg-transparent"
                        )}
                      />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
              {CLIENT_PORTAL_URL ? (
                <li className="mt-2 border-t border-border/60 pt-2">
                  <a
                    href={CLIENT_PORTAL_URL}
                    className="flex items-center gap-3 rounded-sm px-1 py-3 text-base font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span aria-hidden="true" className="h-4 w-px" />
                    {CLIENT_PORTAL_LABEL}
                  </a>
                </li>
              ) : null}
              <li className="pt-2">
                <Button className="w-full" asChild>
                  <a
                    href={CALENDLY_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackCalendlyClick("Book a call", { placement: "header" })
                    }
                  >
                    Book a call
                  </a>
                </Button>
              </li>
            </ul>
          </div>
        ) : null}
      </div>
      <ArticleChrome />
    </header>
  );
}
