import Image from 'next/image';
import Link from 'next/link';

import MobileNav from './MobileNav';
import { BUSINESS } from '../lib/site';
import { SITE_NAME } from '../lib/site';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/85 backdrop-blur">
      <div className="container flex items-center justify-between py-3">
        <Link href="/" className="flex items-center gap-3" aria-label={`${SITE_NAME} home`}>
          <Image
            src="/img/logo.png"
            alt={SITE_NAME}
            width={1254}
            height={1254}
            priority
            className="h-12 w-12 object-contain"
          />
          <div className="hidden leading-tight sm:block">
            <div className="text-sm font-semibold text-brand-ink">{SITE_NAME}</div>
            <div className="text-xs text-black/60">{BUSINESS.location}</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-black/70 md:flex">
          <Link className="hover:text-brand-primary" href="/cars">
            Cars
          </Link>
          <Link className="hover:text-brand-primary" href="/bikes">
            Bikes
          </Link>
          <Link className="hover:text-brand-primary" href="/self-drive">
            Self Drive
          </Link>
          <Link className="hover:text-brand-primary" href="/about">
            About
          </Link>
          <Link className="hover:text-brand-primary" href="/contact">
            Contact
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {BUSINESS.phone ? (
            <a
              href={`tel:${BUSINESS.phone}`}
              className="rounded-xl border border-black/10 bg-white px-4 py-2 text-sm font-semibold text-brand-ink shadow-soft hover:border-brand-primary"
            >
              Call Now
            </a>
          ) : null}
          {BUSINESS.whatsapp ? (
            <a
              href={`https://wa.me/${BUSINESS.whatsapp}`}
              className="rounded-xl bg-brand-primary px-4 py-2 text-sm font-semibold text-white shadow-soft hover:bg-brand-secondary"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          ) : null}
        </div>

        <div className="md:hidden">
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
