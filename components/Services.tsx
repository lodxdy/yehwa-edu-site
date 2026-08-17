import RevealOnScroll from "./RevealOnScroll";
import { CloudMotifStrip } from "./svg/CloudMotif";

const services = [
  {
    title: "University shortlisting",
    body: "We match your grades, budget, and goals against programs worldwide and narrow it to a realistic, ambitious shortlist.",
    icon: (
      <path d="M4 12h16M4 12l4-6M4 12l4 6M20 12l-4-6M20 12l-4 6" />
    ),
  },
  {
    title: "Application support",
    body: "Statements of purpose, recommendation letters, and portfolios reviewed line by line until they read like you at your best.",
    icon: <path d="M6 3h9l5 5v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM14 3v6h6" />,
  },
  {
    title: "Test preparation",
    body: "Structured IELTS, TOEFL, and SAT coaching with mock tests and score tracking, taught by counsellors who've sat the exams.",
    icon: <path d="M4 19V5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM9 9h6M9 13h6M9 17h3" />,
  },
  {
    title: "Visa & documentation",
    body: "Financial documents, interview prep, and embassy checklists handled with the precision a visa officer expects.",
    icon: <path d="M3 7l9-4 9 4-9 4-9-4zM3 7v10l9 4 9-4V7M12 11v10" />,
  },
  {
    title: "Scholarship search",
    body: "We track merit and need-based scholarships year-round and flag the ones your profile can genuinely win.",
    icon: <path d="M12 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 16.9 6.2 19.9l1.1-6.5-4.7-4.6 6.5-.9L12 2z" />,
  },
  {
    title: "Pre-departure briefing",
    body: "Housing, banking, first-week logistics, and a Bhutanese-student network already on the ground where you're headed.",
    icon: <path d="M12 3l8 4v5c0 5-3.5 8.5-8 9-4.5-.5-8-4-8-9V7l8-4z" />,
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-maroon-700">
            What we do
          </p>
          <h2 className="mt-3 max-w-xl text-balance font-[family-name:var(--font-display)] text-4xl font-semibold text-ink sm:text-5xl">
            Six services. One counsellor who stays with you.
          </h2>
        </RevealOnScroll>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <RevealOnScroll key={service.title} delay={i * 70}>
              <div className="group h-full rounded-2xl border border-ink/10 bg-white/40 p-7 transition-all hover:-translate-y-1 hover:border-maroon-700/40 hover:shadow-[0_20px_40px_-24px_rgba(67,13,22,0.35)]">
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--maroon-700)"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="transition-colors group-hover:stroke-[var(--saffron-600)]"
                >
                  {service.icon}
                </svg>
                <h3 className="mt-5 font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-soft">
                  {service.body}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>

      <div className="mt-20">
        <CloudMotifStrip
          className="h-8 w-full text-maroon-700/25"
          color="currentColor"
        />
      </div>
    </section>
  );
}
