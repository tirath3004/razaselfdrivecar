import JsonLd from './JsonLd';

export default function FAQSection({ items }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };

  return (
    <>
      <JsonLd data={schema} />
      <div className="rounded-3xl border border-black/5 bg-white p-6 shadow-soft md:p-10">
        <div className="grid gap-5">
          {items.map((item) => (
            <details key={item.q} className="rounded-2xl border border-black/10 bg-white p-4">
              <summary className="cursor-pointer text-sm font-semibold text-brand-ink">{item.q}</summary>
              <div className="mt-3 text-sm leading-6 text-black/70">{item.a}</div>
            </details>
          ))}
        </div>
      </div>
    </>
  );
}
