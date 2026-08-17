import RevealOnScroll from "./RevealOnScroll";

const testimonials = [
  {
    quote:
      "My counsellor caught a gap in my SOP three reviewers before me had missed. That single edit is why I believe I got into my first-choice program.",
    name: "Tshering P.",
    detail: "BSc Computer Science, Melbourne",
  },
  {
    quote:
      "The visa file they prepared was so thorough my interview lasted four minutes. I walked in more nervous than I needed to be.",
    name: "Sonam D.",
    detail: "MSc Data Science, Manchester",
  },
  {
    quote:
      "They talked my parents through the finances in Dzongkha and English both, which mattered more to our family than any brochure.",
    name: "Karma L.",
    detail: "BA Business, Toronto",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-ivory py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <RevealOnScroll>
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-maroon-700">
            Student stories
          </p>
          <h2 className="mt-3 max-w-xl text-balance font-[family-name:var(--font-display)] text-4xl font-semibold text-ink sm:text-5xl">
            In their own words.
          </h2>
        </RevealOnScroll>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <RevealOnScroll key={t.name} delay={i * 80}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-ink/10 bg-ivory-soft p-7">
                <blockquote className="text-[15px] leading-relaxed text-ink">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 border-t border-ink/10 pt-4">
                  <p className="font-[family-name:var(--font-display)] font-semibold text-ink">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-xs text-ink-soft">{t.detail}</p>
                </figcaption>
              </figure>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
