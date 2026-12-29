export default function SEOContentBlock({ heading, children }) {
  return (
    <div className="rounded-3xl border border-black/5 bg-white p-6 text-sm leading-7 text-black/70 shadow-soft md:p-10">
      <h2 className="text-xl font-semibold text-brand-ink">{heading}</h2>
      <div className="mt-4 grid gap-4">{children}</div>
    </div>
  );
}
