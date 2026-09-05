"use client";

import * as React from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, REPO_URL } from "@/lib/content";

/**
 * The header is on screen the whole session, so nothing here animates in.
 * The only motion is the hairline + blur fading in once the page leaves the
 * top — enough to separate the bar from content without drawing attention.
 */
export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="sticky top-0 z-50 border-b border-transparent transition-[background-color,border-color,box-shadow] duration-300 ease-out data-[scrolled=true]:border-hairline data-[scrolled=true]:bg-canvas/80 data-[scrolled=true]:shadow-[var(--shadow-soft-sm)] data-[scrolled=true]:supports-[backdrop-filter]:bg-canvas/65 data-[scrolled=true]:supports-[backdrop-filter]:backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-5 sm:gap-6 sm:px-8">
        <div className="flex min-w-0 items-center gap-2.5">
          <a
            href="#top"
            className="-m-2 shrink-0 rounded-lg p-2 transition-opacity duration-200 hover:opacity-70 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <Logo />
            <span className="sr-only">Back to top</span>
          </a>

          {/*
            The page invents companies, testimonials and figures. On a public
            URL that needs a label, but a full-width bar was too loud for the
            job. This rides along with the wordmark instead, and because the
            header is sticky it stays visible for the whole visit — which the
            banner, sitting above it, did not.

            The visual chip is small, so a pseudo-element carries the 44px
            touch target without inflating the border.
          */}
          <a
            href={REPO_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="relative inline-flex shrink-0 items-center rounded-full border border-border bg-surface px-2 py-0.5 text-[0.6875rem] font-medium tracking-[0.07em] text-muted-foreground uppercase transition-colors duration-200 after:absolute after:-inset-2.5 after:content-[''] hover:border-brand-line hover:text-brand focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            Demo
            <span className="sr-only">
              — fictional content. View the source on GitHub
            </span>
          </a>
        </div>

        <nav aria-label="Sections" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <Button
          asChild
          variant="outline"
          className="press h-11 shrink-0 rounded-xl border-border bg-surface px-4 text-sm font-medium shadow-[var(--shadow-soft-sm)] hover:bg-brand-soft hover:text-foreground"
        >
          {/* Shortened on narrow screens so logo + chip + CTA still fit at 375px. */}
          <a href="#access">
            <span className="sm:hidden">Access</span>
            <span className="hidden sm:inline">Company access</span>
          </a>
        </Button>
      </div>
    </header>
  );
}
