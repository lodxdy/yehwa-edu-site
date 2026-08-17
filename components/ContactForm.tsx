"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    // Honeypot — bots tend to fill every field, real users never see this one.
    if (formData.get("company")) {
      setStatus("success");
      form.reset();
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData)),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-maroon-700/20 bg-saffron-100 p-7"
      >
        <p className="font-[family-name:var(--font-display)] text-xl font-semibold text-maroon-800">
          Message sent.
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          Thank you — a counsellor will reply within one working day. For
          anything urgent, message us on WhatsApp in the meantime.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="name">
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className="field"
          />
        </Field>
        <Field label="Phone" htmlFor="phone">
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            className="field"
          />
        </Field>
      </div>

      <Field label="Email" htmlFor="email">
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          className="field"
        />
      </Field>

      <Field label="Interested in studying in" htmlFor="destination">
        <select id="destination" name="destination" className="field" defaultValue="">
          <option value="" disabled>
            Select a country
          </option>
          <option>Australia</option>
          <option>United Kingdom</option>
          <option>Canada</option>
          <option>United States</option>
          <option>India</option>
          <option>Germany</option>
          <option>New Zealand</option>
          <option>Singapore</option>
          <option>Not sure yet</option>
        </select>
      </Field>

      <Field label="Message" htmlFor="message">
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="field resize-none"
          placeholder="Tell us about your grades, program interests, or timeline."
        />
      </Field>

      {/* Honeypot field, hidden from real users via CSS and off-screen positioning */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm text-maroon-700">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-maroon-700 px-6 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-maroon-600 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? "Sending…" : "Send message"}
      </button>

      <style jsx>{`
        :global(.field) {
          width: 100%;
          border: 1px solid rgba(36, 27, 21, 0.15);
          border-radius: 0.75rem;
          background: var(--ivory);
          padding: 0.7rem 0.9rem;
          font-size: 0.95rem;
          color: var(--ink);
          transition: border-color 0.2s ease;
        }
        :global(.field:focus) {
          border-color: var(--maroon-700);
        }
      `}</style>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-soft"
      >
        {label}
      </label>
      {children}
    </div>
  );
}
