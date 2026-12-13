const SPECS = [
  "Indian Children’s Press",
  "Ages 2–7+",
  "Paperback + Instant eBook",
  "Free Pan-India Shipping ₹499+",
];

export default function SpecBar() {
  return (
    <div className="border-y border-[#231F1B]/10 bg-pearl">
      <div className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium tracking-wide text-soft sm:justify-between sm:text-sm">
          {SPECS.map((spec, i) => (
            <li key={spec} className="inline-flex items-center gap-3">
              {i > 0 && (
                <span
                  aria-hidden="true"
                  className="hidden h-1 w-1 rounded-full bg-[#231F1B]/30 sm:inline-block"
                />
              )}
              <span>{spec}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
