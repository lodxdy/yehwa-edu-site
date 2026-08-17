import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects your information.`,
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 py-20 sm:px-8">
        <h1 className="font-[family-name:var(--font-display)] text-4xl font-semibold text-ink">
          Privacy Policy
        </h1>
        <p className="mt-4 text-sm text-ink-soft">Last updated: 2026</p>

        <div className="mt-10 space-y-8 text-[15px] leading-relaxed text-ink-soft">
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
              What we collect
            </h2>
            <p className="mt-2">
              When you submit our contact form, we collect your name, email
              address, phone number, destination preference, and message
              content. We use this solely to respond to your enquiry.
            </p>
          </section>
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
              How we use it
            </h2>
            <p className="mt-2">
              Information you share is used only to provide counselling
              services and is never sold or shared with third parties for
              marketing purposes. Messages sent via WhatsApp are subject to
              WhatsApp&apos;s own privacy policy.
            </p>
          </section>
          <section>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-ink">
              Contact
            </h2>
            <p className="mt-2">
              Questions about this policy can be sent to{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-maroon-700 underline"
              >
                {siteConfig.email}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
