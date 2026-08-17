import Link from "next/link";
import { siteConfig, buildWhatsAppLink } from "@/lib/site-config";

const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#results", label: "Results" },
  { href: "#testimonials", label: "Stories" },
  { href: "#contact", label: "Contact" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="#top" className="flex items-center gap-2.5 group">
          <svg
            width="34"
            height="34"
            viewBox="0 0 34 34"
            aria-hidden="true"
            className="shrink-0"
          >
            <circle cx="17" cy="17" r="16" fill="var(--maroon-700)" />
            <path
              d="M6 21 L12 13 L16 18 L21 10 L28 21"
              fill="none"
              stroke="var(--saffron-400)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-[family-name:var(--font-display)] text-lg font-semibold tracking-tight text-ink">
            {siteConfig.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-[family-name:var(--font-mono)] text-[13px] uppercase tracking-wide text-ink-soft transition-colors hover:text-maroon-700"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${siteConfig.whatsappNumber}`}
            className="hidden font-[family-name:var(--font-mono)] text-[13px] text-ink-soft sm:block"
          >
            {siteConfig.phoneDisplay}
          </a>
          <a
            href={buildWhatsAppLink(
              "Hi Druk Pathways, I'd like to know more about your study-abroad counselling."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-maroon-700 px-4 py-2 text-sm font-semibold text-ivory transition-colors hover:bg-maroon-600"
          >
            WhatsApp Us
          </a>
        </div>
      </div>
    </header>
  );
}
