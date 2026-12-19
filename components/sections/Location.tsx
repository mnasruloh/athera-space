import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { siteConfig } from "@/data/site";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Location() {
  return (
    <section id="lokasi" className="relative overflow-hidden bg-cream-soft py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-1/3 h-80 w-80 rounded-full bg-caramel/12 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Lokasi & Jam Buka"
            title="Gampang dicari, enak buat mampir."
            description="Ada di Jl. Prof. Dr. Suharso, dekat kawasan kampus dan pusat kota Purwokerto. Parkir luas, buka setiap hari."
          />
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-caramel/25 bg-caramel/14 px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-caramel-dark">
            <Clock className="h-3.5 w-3.5" />
            Buka setiap hari · 10.00–22.00 WIB
          </span>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-[1.18fr_0.82fr] lg:gap-6">
          <Reveal className="h-full">
            <div className="relative h-[380px] overflow-hidden rounded-[2rem] border border-espresso/10 bg-cream-deep shadow-card sm:h-[460px] lg:h-full lg:min-h-[520px]">
              <iframe
                title="Peta lokasi Athera Space di Google Maps"
                src={siteConfig.maps.embedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
              <div className="pointer-events-none absolute left-4 top-4 rounded-full border border-espresso/8 bg-cream-soft/95 px-4 py-2 text-xs font-bold text-espresso shadow-sm backdrop-blur">
                <MapPin className="mr-1.5 inline h-3.5 w-3.5 text-maroon" />
                Athera Space · Purwokerto Timur
              </div>
            </div>
          </Reveal>

          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-[2rem] border border-espresso/8 bg-cream p-6 shadow-[0_24px_60px_-44px_rgba(43,22,10,0.55)] sm:p-8 lg:p-9">
              <div className="space-y-7">
                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-maroon text-cream-soft">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-caramel-dark">
                      Alamat
                    </p>
                    <p className="mt-2 text-base font-semibold leading-7 text-espresso">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-espresso/8" />

                <div className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-caramel/18 text-caramel-dark">
                    <Clock className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-caramel-dark">
                      Jam buka
                    </p>
                    <p className="mt-2 text-base font-semibold leading-7 text-espresso">
                      {siteConfig.hours.label}
                      <br />
                      {siteConfig.hours.time}
                    </p>
                  </div>
                </div>

                <div className="h-px bg-espresso/8" />

                <div>
                  <p className="text-[0.68rem] font-bold uppercase tracking-[0.2em] text-caramel-dark">
                    Kontak & sosial media
                  </p>
                  <ul className="mt-3 space-y-2.5">
                    <li>
                      <a
                        href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-espresso/78 transition hover:text-maroon"
                      >
                        <MessageCircle className="h-4 w-4 text-caramel-dark" />
                        WhatsApp {siteConfig.contact.whatsappDisplay}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition group-hover:opacity-100" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={siteConfig.socials.instagram.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-espresso/78 transition hover:text-maroon"
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded-full border border-caramel-dark/50 text-[0.55rem] font-bold text-caramel-dark">
                          ig
                        </span>
                        Instagram {siteConfig.socials.instagram.handle}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition group-hover:opacity-100" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={siteConfig.socials.tiktok.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-espresso/78 transition hover:text-maroon"
                      >
                        <span className="flex h-4 w-4 items-center justify-center rounded-full border border-caramel-dark/50 text-[0.55rem] font-bold text-caramel-dark">
                          tt
                        </span>
                        TikTok {siteConfig.socials.tiktok.handle}
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition group-hover:opacity-100" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-auto pt-8">
                <a
                  href={siteConfig.maps.directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={buttonStyles({
                    variant: "primary",
                    size: "lg",
                    className: "w-full",
                  })}
                >
                  <Navigation className="h-4 w-4" />
                  Petunjuk Arah
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="mt-3 text-center text-xs leading-5 text-espresso/48">
                  Tombol akan membuka Google Maps di tab baru.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
