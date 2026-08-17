import RevealOnScroll from "./RevealOnScroll";

const steps = [
  {
    n: "01",
    title: "Free consultation",
    body: "A 30-minute conversation, in person in Thimphu or over WhatsApp, to understand your grades, budget, and where you want to end up.",
  },
  {
    n: "02",
    title: "Shortlist & strategy",
    body: "We hand you 4–6 programs ranked by fit, cost, and admission odds, plus a month-by-month timeline to intake.",
  },
  {
    n: "03",
    title: "Applications & tests",
    body: "Essays, references, and test prep run in parallel so nothing slips against embassy and university deadlines.",
  },
  {
    n: "04",
    title: "Offers & visa filing",
    body: "Once offers land, we prepare your financial file and walk through the visa interview until it's second nature.",
  },
  {
    n: "05",
    title: "Departure",
    body: "Flights, housing, and a briefing on your first two weeks abroad — plus a standing WhatsApp line while you settle in.",
  },
];

export default function Process() {
  return (
    <section id="process" className="bg-ivory-soft py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-maroon-700">
            How it works
          </p>
          <h2 className="mt-3 max-w-xl text-balance font-[family-name:var(--font-display)] text-4xl font-semibold text-ink sm:text-5xl">
            Five steps from Thimphu to your first lecture.
          </h2>
        </RevealOnScroll>

        <ol className="mt-14 space-y-0">
          {steps.map((step, i) => (
            <RevealOnScroll key={step.n} delay={i * 60}>
              <li className="flex gap-6 border-t border-ink/10 py-7 first:border-t-0 sm:gap-10">
                <span className="font-[family-name:var(--font-mono)] text-sm text-maroon-700/70">
                  {step.n}
                </span>
                <div className="grid gap-1 sm:grid-cols-[220px_1fr] sm:gap-8">
                  <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
                    {step.title}
                  </h3>
                  <p className="max-w-xl text-[15px] leading-relaxed text-ink-soft">
                    {step.body}
                  </p>
                </div>
              </li>
            </RevealOnScroll>
          ))}
        </ol>
      </div>
    </section>
  );
}
