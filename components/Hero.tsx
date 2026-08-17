import { buildWhatsAppLink, siteConfig } from "@/lib/site-config";
import { MountainRange } from "./svg/MountainRange";
import { DriftingClouds } from "./svg/CloudMotif";

const stats = [
  { value: "500+", label: "Students placed" },
  { value: "12", label: "Countries" },
  { value: "98%", label: "Visa success rate" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-ivory pt-14 pb-0 sm:pt-20"
    >
      {/* Drifting cloud motif, tiled and animated; hidden from screen readers */}
      <div className="pointer-events-none absolute inset-x-0 top-6 h-40 opacity-70">
        <div className="flex w-[200%] animate-drift">
          <DriftingClouds className="h-40 w-full" />
          <DriftingClouds className="h-40 w-full" />
        </div>
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-maroon-700/25 bg-saffron-100 px-3 py-1 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-maroon-800">
            Education consultancy · Thimphu, Bhutan
          </p>
          <h1 className="text-balance font-[family-name:var(--font-display)] text-[2.6rem] font-semibold leading-[1.05] text-ink sm:text-6xl">
            Your path abroad,{" "}
            <span className="text-maroon-700">charted from Bhutan.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
            {siteConfig.description} No two students take the same road — we
            build yours with you, from the first shortlist to the day you
            board.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppLink(
                "Hi Druk Pathways, I'd like to book a free consultation."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-maroon-700 px-6 py-3.5 text-sm font-semibold text-ivory shadow-[0_10px_30px_-12px_rgba(122,29,46,0.7)] transition-transform hover:-translate-y-0.5 hover:bg-maroon-600"
            >
              Book a free consultation
            </a>
            <a
              href="#services"
              className="rounded-full border border-ink/20 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-maroon-700 hover:text-maroon-700"
            >
              See how it works
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-ink/10 pt-6">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-[family-name:var(--font-mono)] text-2xl font-semibold text-maroon-700">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-xs leading-snug text-ink-soft">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Decorative side panel echoing a dzong window frame */}
        <div className="relative mx-auto hidden aspect-[4/5] w-full max-w-sm lg:block">
          <div className="absolute inset-0 rounded-t-[3rem] border-8 border-maroon-700 bg-saffron-100" />
          <div className="absolute inset-3 overflow-hidden rounded-t-[2.5rem] border-4 border-saffron-500">
            <svg viewBox="0 0 300 380" className="h-full w-full" aria-hidden="true">
              <rect width="300" height="380" fill="var(--indigo-900)" />
              <g fill="var(--ivory)" opacity="0.9">
                <circle cx="150" cy="150" r="70" opacity="0.15" />
                <circle cx="150" cy="150" r="46" opacity="0.25" />
              </g>
              <g fill="var(--saffron-400)">
                <circle cx="150" cy="150" r="10" />
                <circle cx="90" cy="230" r="4" />
                <circle cx="210" cy="240" r="5" />
                <circle cx="70" cy="90" r="3" />
                <circle cx="230" cy="100" r="4" />
                <circle cx="150" cy="300" r="4" />
              </g>
              <path
                d="M40 340 Q150 280 260 340"
                fill="none"
                stroke="var(--saffron-500)"
                strokeWidth="3"
              />
            </svg>
          </div>
          <div className="absolute -bottom-4 left-1/2 h-8 w-[85%] -translate-x-1/2 rounded-full bg-maroon-900/20 blur-md" />
        </div>
      </div>

      <div className="relative mt-16 h-40 w-full sm:h-56">
        <MountainRange className="h-full w-full" />
      </div>
    </section>
  );
}
