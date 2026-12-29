import JsonLd from './JsonLd';
import { breadcrumbSchema } from '../lib/schema';

export default function Section({
  title,
  subtitle,
  children,
  as = 'h2',
  breadcrumbPath,
}) {
  const Heading = as;

  return (
    <section className="py-10">
      <div className="container">
        <div className="max-w-2xl">
          {breadcrumbPath ? <JsonLd data={breadcrumbSchema(breadcrumbPath, title)} /> : null}
          {title ? <Heading className="text-2xl font-semibold tracking-tight text-brand-ink md:text-3xl">{title}</Heading> : null}
          {subtitle ? <p className="mt-3 text-sm leading-6 text-black/70 md:text-base">{subtitle}</p> : null}
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
