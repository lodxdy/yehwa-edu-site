import RevealOnScroll from "./RevealOnScroll";
import { CloudMotifStrip } from "./svg/CloudMotif";

const results = [
  { value: "500+", label: "Students placed since 2016" },
  { value: "98%", label: "Visa approval rate" },
  { value: "40+", label: "Partner universities" },
  { value: "12", label: "Destination countries" },
];

export default function StatsBanner() {
  return (
    <section
      id="results"
      className="relative overflow-hidden bg-maroon-800 py-20 text-ivory"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 opacity-40">
        <div className="flex w-[200%] animate-drift-slow">
          <CloudMotifStrip className="h-10 w-full" color="var(--saffron-400)" />
          <CloudMotifStrip className="h-10 w-full" color="var(--saffron-400)" />
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 rotate-180 opacity-40">
        <div className="flex w-[200%] animate-drift-slow">
          <CloudMotifStrip className="h-10 w-full" color="var(--saffron-400)" />
          <CloudMotifStrip className="h-10 w-full" color="var(--saffron-400)" />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <p className="text-center font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-saffron-400">
            Track record
          </p>
        </RevealOnScroll>
        <div className="mt-10 grid grid-cols-2 gap-10 sm:grid-cols-4">
          {results.map((r, i) => (
            <RevealOnScroll key={r.label} delay={i * 80}>
              <div className="text-center">
                <p className="font-[family-name:var(--font-display)] text-4xl font-semibold text-saffron-400 sm:text-5xl">
                  {r.value}
                </p>
                <p className="mt-2 text-sm leading-snug text-ivory/80">
                  {r.label}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
