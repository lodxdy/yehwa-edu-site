import { buildWhatsAppLink, siteConfig } from "@/lib/site-config";
import RevealOnScroll from "./RevealOnScroll";
import ContactForm from "./ContactForm";

export default function Contact() {
  return (
    <section id="contact" className="bg-ivory-soft py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
        <RevealOnScroll>
          <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-maroon-700">
            Get in touch
          </p>
          <h2 className="mt-3 text-balance font-[family-name:var(--font-display)] text-4xl font-semibold text-ink sm:text-5xl">
            Let&apos;s find your program.
          </h2>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-ink-soft">
            Drop by our Thimphu office, message us on WhatsApp for the
            fastest reply, or send a note below and a counsellor will get
            back to you within one working day.
          </p>

          <div className="mt-10 space-y-6">
            <InfoRow label="Office">
              {siteConfig.address.line1}
              <br />
              {siteConfig.address.line2}
            </InfoRow>
            <InfoRow label="Hours">{siteConfig.hours}</InfoRow>
            <InfoRow label="Email">
              <a
                href={`mailto:${siteConfig.email}`}
                className="underline decoration-saffron-500 decoration-2 underline-offset-4 hover:text-maroon-700"
              >
                {siteConfig.email}
              </a>
            </InfoRow>
            <InfoRow label="WhatsApp">
              <a
                href={buildWhatsAppLink(
                  "Hi Druk Pathways, I'd like to know more about your study-abroad counselling."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-saffron-500 decoration-2 underline-offset-4 hover:text-maroon-700"
              >
                {siteConfig.phoneDisplay}
              </a>
            </InfoRow>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={100}>
          <div className="rounded-3xl border border-ink/10 bg-white/50 p-7 sm:p-9">
            <ContactForm />
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}

function InfoRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-6 border-t border-ink/10 pt-4 first:border-t-0 first:pt-0">
      <span className="w-24 shrink-0 font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-ink-soft">
        {label}
      </span>
      <span className="text-[15px] text-ink">{children}</span>
    </div>
  );
}
