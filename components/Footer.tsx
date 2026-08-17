import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { CloudMotifStrip } from "./svg/CloudMotif";

export default function Footer() {
  return (
    <footer className="bg-maroon-900 text-ivory">
      <CloudMotifStrip className="h-6 w-full text-saffron-500/40" />
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-3">
          <div>
            <p className="font-[family-name:var(--font-display)] text-xl font-semibold">
              {siteConfig.name}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/70">
              {siteConfig.tagline}.
            </p>
          </div>

          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-saffron-400">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/80">
              <li><a href="#services" className="hover:text-saffron-400">Services</a></li>
              <li><a href="#process" className="hover:text-saffron-400">Process</a></li>
              <li><a href="#testimonials" className="hover:text-saffron-400">Student stories</a></li>
              <li><a href="#contact" className="hover:text-saffron-400">Contact</a></li>
            </ul>
          </div>

          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-saffron-400">
              Reach us
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/80">
              <li>{siteConfig.address.line1}, {siteConfig.address.line2}</li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="hover:text-saffron-400">
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.whatsappNumber}`} className="hover:text-saffron-400">
                  {siteConfig.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <p>
            <Link href="/privacy" className="hover:text-saffron-400">
              Privacy policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
