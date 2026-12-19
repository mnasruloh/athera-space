import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, MapPin, Star } from "lucide-react";
import { heroProducts } from "@/data/menu";
import { siteConfig } from "@/data/site";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";

export function Hero() {
  return (
    <section
      id="beranda"
      className="paper-grain relative overflow-hidden bg-cream pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-caramel/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/3 h-[26rem] w-[26rem] rounded-full bg-maroon/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 hidden h-[34rem] w-[34rem] -translate-x-1/2 rounded-full border border-dashed border-caramel/25 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-espresso/10 bg-cream-soft/75 px-4 py-2 text-[0.68rem] font-bold uppercase tracking-[0.2em] text-espresso/65 shadow-sm backdrop-blur">
            <MapPin className="h-3.5 w-3.5 text-caramel-dark" />
            Purwokerto · Coffee, Eats & Space
          </p>

          <div className="relative mx-auto mt-5 w-full max-w-[620px]">
            <Image
              src="/images/brand/logo.png"
              alt="athera by TemanNongkrong"
              width={1400}
              height={465}
              priority
              sizes="(max-width: 768px) 90vw, 620px"
              className="h-auto w-full"
            />
          </div>

          <h1 className="text-balance mx-auto mt-5 max-w-3xl font-display text-[2.45rem] font-semibold leading-[1.04] tracking-[-0.035em] text-espresso sm:text-5xl lg:text-[3.75rem]">
            {siteConfig.headline}
          </h1>

          <p className="mt-5 text-sm font-medium italic tracking-[0.01em] text-caramel-dark sm:text-base">
            “{siteConfig.tagline}”
          </p>

          <p className="text-pretty mx-auto mt-5 max-w-2xl text-base leading-7 text-espresso/68 sm:text-lg">
            Tempat buat ngopi santai, nugas, ngobrol panjang, atau sekadar
            berhenti sejenak dari rutinitas.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/menu"
              className={buttonStyles({
                variant: "primary",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              Lihat Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="#reservasi"
              className={buttonStyles({
                variant: "outline",
                size: "lg",
                className: "w-full sm:w-auto",
              })}
            >
              <CalendarDays className="h-4 w-4" />
              Reservasi Tempat
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-espresso/65">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-caramel-dark" />
              {siteConfig.hours.label}, {siteConfig.hours.time}
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-caramel/70 sm:inline-block" />
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-caramel-dark" />
              Jl. Prof. Dr. Suharso No. 5, Purwokerto
            </span>
          </div>
        </div>

        <div className="relative mx-auto mt-12 max-w-6xl sm:mt-14">
          <div className="relative overflow-hidden rounded-t-[2.75rem] rounded-b-[2rem] border border-espresso/8 bg-gradient-to-b from-cream-soft via-cream-deep/65 to-caramel/25 px-3 pb-5 pt-12 shadow-soft sm:px-8 sm:pb-10 sm:pt-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-[125%] w-[125%] -translate-x-1/2 rounded-[50%] border border-cream-soft/60"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-8 h-[115%] w-[110%] -translate-x-1/2 rounded-[50%] bg-cream-soft/30 blur-2xl"
            />

            <div className="absolute left-4 top-4 z-10 sm:left-7 sm:top-7">
              <Badge variant="maroon" className="normal-case tracking-[0.08em]">
                <Star className="h-3.5 w-3.5 fill-current" />
                Favorit pengunjung
              </Badge>
            </div>
            <div className="absolute right-4 top-4 z-10 hidden sm:right-7 sm:top-7 sm:block">
              <Badge variant="cream" className="normal-case tracking-[0.06em]">
                <Clock className="h-3.5 w-3.5 text-caramel-dark" />
                Buka tiap hari · 10.00–22.00
              </Badge>
            </div>

            <div className="relative grid grid-cols-3 items-end gap-1 sm:gap-6 lg:gap-10">
              {heroProducts.map((product, index) => (
                <div
                  key={product.id}
                  className={`group relative flex items-end justify-center ${
                    index === 1 ? "z-[2] -translate-y-2 sm:-translate-y-5" : "z-[1]"
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute rounded-full bg-caramel/20 blur-2xl ${
                      index === 1
                        ? "inset-x-[5%] bottom-[8%] top-[18%]"
                        : "inset-x-[10%] bottom-[6%] top-[22%]"
                    }`}
                  />
                  <div
                    className={`relative w-full ${
                      index === 2
                        ? "aspect-[5/4] max-w-[430px] translate-y-1"
                        : index === 1
                          ? "aspect-[4/5] max-w-[250px]"
                          : "aspect-[4/5] max-w-[230px]"
                    }`}
                  >
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      priority
                      sizes="(max-width: 640px) 30vw, (max-width: 1024px) 28vw, 310px"
                      className={`object-contain drop-shadow-[0_28px_24px_rgba(43,22,10,0.22)] transition duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03] ${
                        index === 1 ? "float-slow" : index === 0 ? "float-slower" : "float-slowest"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="relative mt-3 text-center text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-espresso/42 sm:mt-5">
              Ice Taro Latte · Lychee Tea Boba · Athera Platter
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
