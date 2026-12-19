import Link from "next/link";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { CurrentYear } from "@/components/layout/CurrentYear";

const footerLinkClass =
  "inline-flex items-center gap-1.5 text-sm text-cream-soft/72 transition hover:text-cream-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel rounded-sm";

export function Footer() {
  return (
    <footer className="paper-grain paper-grain-dark relative overflow-hidden bg-espresso text-cream-soft">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-36 h-96 w-96 rounded-full bg-caramel/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-maroon/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_0.7fr_1fr_1.1fr]">
          <div className="max-w-md">
            <Link href="/#beranda" className="inline-flex flex-col leading-none">
              <span className="font-display text-4xl font-semibold lowercase tracking-[-0.045em] text-cream-soft">
                athera
              </span>
              <span className="mt-1.5 text-[0.62rem] font-bold uppercase tracking-[0.24em] text-cream-soft/55">
                by TemanNongkrong
              </span>
            </Link>
            <p className="mt-6 font-display text-2xl font-medium leading-snug text-cream-soft/90">
              {siteConfig.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-6 text-cream-soft/62">
              Ruang hangat di Purwokerto untuk berkumpul, berkarya, dan
              melepas penat.
            </p>
          </div>

          <div>
            <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-caramel">
              Jelajahi
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/#reservasi" className={footerLinkClass}>
                  Reservasi
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-caramel">
              Kunjungi
            </h2>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-cream-soft/72">
              <li className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-caramel" />
                <a
                  href={siteConfig.maps.searchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={footerLinkClass}
                >
                  {siteConfig.address.full}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-caramel" />
                <span>
                  {siteConfig.hours.label}
                  <br />
                  {siteConfig.hours.time}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-[0.7rem] font-bold uppercase tracking-[0.22em] text-caramel">
              Terhubung
            </h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className={footerLinkClass}
                >
                  WhatsApp {siteConfig.contact.whatsappDisplay}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.instagram.url}
                  target="_blank"
                  rel="noreferrer"
                  className={footerLinkClass}
                >
                  Instagram {siteConfig.socials.instagram.handle}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socials.tiktok.url}
                  target="_blank"
                  rel="noreferrer"
                  className={footerLinkClass}
                >
                  TikTok {siteConfig.socials.tiktok.handle}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
            <p className="mt-7 text-xs leading-5 text-cream-soft/45">
              Parkir luas · Indoor ber-AC · Area outdoor
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream-soft/12 pt-6 text-xs text-cream-soft/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear fallback={2026} /> {siteConfig.name}. All rights
            reserved.
          </p>
          <p>
            {siteConfig.byline} · Dibuat dengan hangat di Purwokerto.
          </p>
        </div>
      </div>
    </footer>
  );
}
