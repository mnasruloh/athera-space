import Image from "next/image";
import Link from "next/link";
import {
  RiInstagramLine,
  RiMapPinLine,
  RiTiktokFill,
  RiTimeLine,
} from "@remixicon/react";
import { siteConfig } from "@/data/site";
import { CurrentYear } from "@/components/layout/CurrentYear";

const footerHeadingClass =
  "text-[14px] font-bold leading-5 text-white lg:text-[16px] lg:leading-6";

const footerTextClass =
  "text-[14px] leading-5 text-cream/65 lg:text-[16px] lg:leading-6";

const socialLinkClass =
  "inline-flex items-center gap-2 text-[14px] font-semibold leading-5 text-cream/70 transition hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-4 focus-visible:ring-offset-espresso rounded-sm lg:text-[16px] lg:leading-6";

const locationIconClass = "mt-0.5 size-4 shrink-0 text-cream/65 lg:mt-1";
const socialIconClass = "size-4 shrink-0 translate-y-px text-cream/65";

export function Footer({ hours = siteConfig.hours }: { hours?: { opens: string; closes: string } }) {
  const closing = hours.closes === "00:00" ? "24.00" : hours.closes.replace(":", ".");
  const time = `${hours.opens.replace(":", ".")}–${closing} WIB`;
  return (
    <footer className="relative overflow-hidden bg-espresso text-cream">
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.65fr_1.1fr_0.7fr] lg:gap-12">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/#beranda" className="inline-flex">
              <Image
                src="/images/brand/logo-white.png"
                alt="Athera Space by TemanNongkrong"
                width={1400}
                height={465}
                quality={90}
                sizes="96px"
                className="h-8 w-auto"
              />
            </Link>
            <p className="mt-6 font-display text-[14px] font-normal leading-snug text-white lg:text-[20px] lg:text-cream">
              {siteConfig.tagline}.
            </p>
            <p className="mt-4 text-[14px] text-cream/50 lg:text-[16px]">
              Dibuat di Purwokerto © <CurrentYear />.
            </p>
          </div>

          <div>
            <p className={footerHeadingClass}>Lokasi dan Jam Buka</p>
            <div className="mt-4 flex flex-col gap-4">
              <div className="flex items-start gap-2.5">
                <RiMapPinLine
                  aria-hidden="true"
                  className={locationIconClass}
                />
                <p className={footerTextClass}>
                  <a
                    href={siteConfig.maps.searchUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-sm underline-offset-4 transition hover:text-cream hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
                  >
                    {siteConfig.address.full}
                  </a>
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <RiTimeLine
                  aria-hidden="true"
                  className={locationIconClass}
                />
                <p className={footerTextClass}>
                  {siteConfig.hours.label}, {time}
                </p>
              </div>
            </div>
          </div>

          <div>
            <p className={footerHeadingClass}>Sosial Media</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 lg:flex-col lg:items-start lg:gap-x-0 lg:gap-y-3">
              <a
                href={siteConfig.socials.instagram.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`Instagram ${siteConfig.socials.instagram.label} ${siteConfig.socials.instagram.handle}`}
                className={socialLinkClass}
              >
                <RiInstagramLine aria-hidden="true" className={socialIconClass} />
                {siteConfig.socials.instagram.handle}
              </a>
              <a
                href={siteConfig.socials.tiktok.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`TikTok ${siteConfig.socials.tiktok.label} ${siteConfig.socials.tiktok.handle}`}
                className={socialLinkClass}
              >
                <RiTiktokFill aria-hidden="true" className={socialIconClass} />
                {siteConfig.socials.tiktok.handle}
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
