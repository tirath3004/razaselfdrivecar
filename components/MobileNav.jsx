'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        className="inline-flex h-10 items-center justify-center rounded-xl border border-black/10 bg-white px-3 text-sm font-semibold text-brand-ink"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle menu"
      >
        Menu
      </button>

      {open ? (
        <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-soft">
          <div className="flex flex-col p-2 text-sm font-medium">
            <Link className="rounded-xl px-3 py-2 hover:bg-black/5" href="/cars" onClick={() => setOpen(false)}>
              Cars
            </Link>
            <Link className="rounded-xl px-3 py-2 hover:bg-black/5" href="/bikes" onClick={() => setOpen(false)}>
              Bikes
            </Link>
            <Link className="rounded-xl px-3 py-2 hover:bg-black/5" href="/self-drive" onClick={() => setOpen(false)}>
              Self Drive
            </Link>
            <Link className="rounded-xl px-3 py-2 hover:bg-black/5" href="/about" onClick={() => setOpen(false)}>
              About
            </Link>
            <Link className="rounded-xl px-3 py-2 hover:bg-black/5" href="/contact" onClick={() => setOpen(false)}>
              Contact
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}
