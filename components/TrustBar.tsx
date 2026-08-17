const countries = [
  "Australia",
  "United Kingdom",
  "Canada",
  "United States",
  "India",
  "Germany",
  "New Zealand",
  "Singapore",
];

export default function TrustBar() {
  return (
    <div className="border-y border-ink/10 bg-ivory-soft py-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 sm:px-8">
        <p className="font-[family-name:var(--font-mono)] text-xs uppercase tracking-wide text-ink-soft">
          Placements across
        </p>
        <ul className="flex flex-wrap gap-x-7 gap-y-2">
          {countries.map((country) => (
            <li
              key={country}
              className="font-[family-name:var(--font-display)] text-sm text-ink-soft"
            >
              {country}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
