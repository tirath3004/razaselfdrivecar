import './globals.css';

import Script from 'next/script';
import Footer from '../components/Footer';
import Header from '../components/Header';
import FloatingWhatsAppButton from '../components/FloatingWhatsAppButton';
import StickyCallButton from '../components/StickyCallButton';

import { BUSINESS, SITE_NAME, SITE_URL } from '../lib/site';

export const viewport = {
  themeColor: '#0C4A6E',
};

export async function generateMetadata() {
  const title = `${SITE_NAME} | Car Rental in Goa & Bike Rental in Goa`;
  const description =
    'Book self-drive cars and bikes in Goa, with daily prices, online booking without a deposit, and service across North and South Goa.';
  const image = '/img/misc/goa-hero.jpg';

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    icons: {
      icon: [
        { url: '/img/logo.png', type: 'image/png' },
      ],
      apple: [
        { url: '/img/logo.png', type: 'image/png' },
      ],
    },
    keywords: [
      'Self drive car rental Goa',
      'Car on rent in Goa',
      'Bike on rent in Goa',
      'Scooter rental Goa',
      'Car rental Dabolim airport',
      'Car rental Mopa airport',
    ],
    alternates: { canonical: '/' },
    openGraph: {
      type: 'website',
      title,
      description,
      siteName: SITE_NAME,
      url: SITE_URL,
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

export default function RootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AutoRental',
    '@id': `${SITE_URL}/#business`,
    name: SITE_NAME,
    url: SITE_URL,
    telephone: BUSINESS.phone,
    address: BUSINESS.address,
    areaServed: BUSINESS.serviceAreas,
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: BUSINESS.openingHours.opens,
        closes: BUSINESS.openingHours.closes,
      },
    ],
    image: new URL('/img/misc/goa-hero.jpg', SITE_URL).toString(),
    logo: new URL('/img/logo.png', SITE_URL).toString(),
  };

  const websiteJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: {
      '@id': `${SITE_URL}/#business`,
    },
  };

  return (
    <html lang="en">
      <body>
        <Script
          async
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5F95WGSM"
          strategy="afterInteractive"
        />
        <Script id="google-tag-manager-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsAppButton />
        <StickyCallButton />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
