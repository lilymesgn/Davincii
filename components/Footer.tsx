import Link from "next/link";
import { MapPin, Phone, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line dark:border-line-dark bg-surface dark:bg-surface-dark">
      <div className="ethio-pattern absolute inset-0" />
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold tracking-[0.15em]">
              DA<span className="text-accent">VINCI</span>
            </p>
            <p className="mt-3 max-w-xs text-sm text-ink/60 dark:text-ink-dark/60">
              Ethiopia&apos;s home for PlayStation and premium electronics — curated,
              demoed, and explained by people who actually play.
            </p>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-accent">
              Explore
            </p>
            <ul className="mt-4 space-y-2 text-sm text-ink/70 dark:text-ink-dark/70">
              <li><Link href="/about" className="hover:text-accent">About the Store</Link></li>
              <li><Link href="/gaming-hub" className="hover:text-accent">Gaming Hub</Link></li>
              <li><Link href="/team" className="hover:text-accent">Our Team</Link></li>
              <li><Link href="/gallery" className="hover:text-accent">Gallery</Link></li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-accent">
              Visit
            </p>
            <ul className="mt-4 space-y-3 text-sm text-ink/70 dark:text-ink-dark/70">
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
                Bole Road, Addis Ababa, Ethiopia
              </li>
              <li className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-accent" />
                +251 91 234 5678
              </li>
            </ul>
          </div>

          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-widest text-accent">
              Follow
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="#"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line dark:border-line-dark hover:border-accent hover:text-accent transition-colors"
              >
                <Instagram size={16} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-line dark:border-line-dark pt-6 text-xs text-ink/40 dark:text-ink-dark/40 sm:flex-row">
          <p>© {new Date().getFullYear()} DaVinci PlayStation &amp; Electronics. All rights reserved.</p>
          <Link href="/admin" className="hover:text-accent">Staff Login</Link>
        </div>
      </div>
    </footer>
  );
}
