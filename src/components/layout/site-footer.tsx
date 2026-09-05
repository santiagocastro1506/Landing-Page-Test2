import { Logo } from "@/components/brand/logo";
import { Separator } from "@/components/ui/separator";
import { REPO_URL } from "@/lib/content";

const FOOTER_LINKS = [
  { href: "#benefits", label: "Benefits" },
  { href: "#customers", label: "Customers" },
  { href: "#faq", label: "FAQ" },
  { href: "#access", label: "Request access" },
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-hairline bg-surface-sunken">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <Logo />

          <nav aria-label="Footer">
            <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    // Negative margin keeps the visual rhythm while the hit
                    // area stays at 44px for touch.
                    className="-mx-2 -my-3 inline-block rounded-lg px-2 py-3 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Separator className="my-8 bg-hairline" />

        <div className="flex flex-col gap-2 text-[0.8125rem] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} · Concept and build by{" "}
            <a
              href={REPO_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="font-medium text-foreground underline underline-offset-3 transition-colors duration-200 hover:text-brand"
            >
              Santiago Castro
            </a>
          </p>
          <p>
            Demonstration project. The companies, testimonials and figures are
            fictional, and the form does not send any data.
          </p>
        </div>
      </div>
    </footer>
  );
}
