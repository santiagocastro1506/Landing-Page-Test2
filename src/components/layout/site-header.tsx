"use client";

import * as React from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/lib/content";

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
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
        <a
          href="#inicio"
          className="-m-2 rounded-lg p-2 transition-opacity duration-200 hover:opacity-70 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          <Logo />
          <span className="sr-only">Ir al inicio</span>
        </a>

        <nav aria-label="Secciones" className="hidden items-center gap-1 md:flex">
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
          className="press h-11 rounded-xl border-border bg-surface px-4 text-sm font-medium shadow-[var(--shadow-soft-sm)] hover:bg-brand-soft hover:text-foreground"
        >
          <a href="#acceso">Acceso a Empresas</a>
        </Button>
      </div>
    </header>
  );
}
