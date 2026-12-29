import { SITE_NAME, SITE_URL } from './site';

export function buildMetadata({
  title,
  description,
  keywords,
  canonicalPath,
}) {
  const image = '/img/misc/goa-hero.jpg';

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords,
    alternates: { canonical: canonicalPath },
    openGraph: {
      type: 'website',
      title,
      description,
      siteName: SITE_NAME,
      url: new URL(canonicalPath, SITE_URL).toString(),
      images: [
        {
          url: image,
          width: 1600,
          height: 900,
          alt: 'Goa coast with a sandy beach and palm trees',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
