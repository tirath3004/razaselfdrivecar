import Image from 'next/image';
import Link from 'next/link';

import { BUSINESS, SITE_NAME } from '../lib/site';

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-black/5 bg-white">
      <div className="container grid gap-10 py-12 md:grid-cols-2">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/img/logo.png"
              alt={SITE_NAME}
              width={1254}
              height={1254}
              className="h-12 w-12 object-contain"
            />
            <div className="text-base font-semibold text-brand-ink">{SITE_NAME}</div>
          </div>
          <div className="mt-2 text-sm text-black/60">{BUSINESS.location}</div>
          {BUSINESS.phones.length || BUSINESS.whatsapp ? (
            <div className="mt-4 flex flex-col gap-2 text-sm">
              {BUSINESS.phones.map((phone) => (
                <a
                  key={phone}
                  className="flex items-center gap-2 text-brand-primary hover:underline"
                  href={`tel:${phone.replace(/\s+/g, '')}`}
                >
                  {phone}
                </a>
              ))}
              {BUSINESS.whatsapp ? (
                <a
                  className="flex items-center gap-2 text-brand-primary hover:underline"
                  href={`https://wa.me/${BUSINESS.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              ) : null}
            </div>
          ) : null}
        </div>

        <div>
          <div className="mt-3 grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-black/70">
            <div className="grid gap-2">
              <div className="text-xs font-semibold uppercase tracking-wide text-black/50">Rentals</div>
              <Link className="hover:text-brand-primary" href="/cars">
                Car Rental in Goa
              </Link>
              <Link className="hover:text-brand-primary" href="/bikes">
                Bike Rental in Goa
              </Link>
              <Link className="hover:text-brand-primary" href="/self-drive">
                Self Drive Car Rental Goa
              </Link>
              <Link className="hover:text-brand-primary" href="/prices">
                Rental Prices
              </Link>
              <Link className="hover:text-brand-primary" href="/service-areas">
                Service Areas
              </Link>
            </div>
            <div className="grid gap-2">
              <div className="text-xs font-semibold uppercase tracking-wide text-black/50">Company</div>
              <Link className="hover:text-brand-primary" href="/contact">
                Contact
              </Link>
              <Link className="hover:text-brand-primary" href="/privacy-policy">
                Privacy Policy
              </Link>
              <Link className="hover:text-brand-primary" href="/terms-and-conditions">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-black/5">
        <div className="container py-6 text-xs text-black/60">© {new Date().getFullYear()} {SITE_NAME}. All rights reserved.</div>
      </div>
    </footer>
  );
}
