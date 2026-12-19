import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { outdoorPhoto, roomPhotos } from "@/data/facilities";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Atmosphere() {
  return (
    <section id="suasana" className="bg-cream px-3 py-6 sm:px-5 sm:py-8 lg:py-10">
      <div className="paper-grain paper-grain-dark relative mx-auto max-w-[1480px] overflow-hidden rounded-[2.5rem] bg-espresso px-5 py-16 text-cream-soft sm:rounded-[3rem] sm:px-10 sm:py-20 lg:px-14 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-24 h-96 w-96 rounded-full bg-caramel/14 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-maroon/60 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl">
          <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="Suasana & Ruang"
              title="Pilih sudut favoritmu."
              description="Empat area dengan karakter berbeda. Mau fokus nugas, ngobrol serius, atau sekadar lihat keluar sebentar—semuanya ada tempatnya."
              tone="light"
              className="max-w-2xl"
            />
            <p className="hidden max-w-xs text-sm leading-6 text-cream-soft/55 lg:block">
              Indoor ber-AC, pilihan area smoking dan non-smoking, sampai area
              outdoor yang bikin betah.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3 sm:gap-5 lg:mt-14">
            {roomPhotos.map((room, index) => (
              <Reveal key={room.id} className="h-full">
                <article className="group relative h-full min-h-[380px] overflow-hidden rounded-[2rem] border border-cream-soft/10 bg-cream-soft/5 sm:min-h-[440px] lg:min-h-[500px]">
                  <Image
                    src={room.image}
                    alt={room.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 32vw, 30vw"
                    className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/28 to-transparent" />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-5">
                    <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-cream-soft/25 bg-espresso/35 px-2.5 text-[0.68rem] font-bold tracking-[0.16em] text-cream-soft backdrop-blur">
                      0{index + 1}
                    </span>
                    <Badge variant="outlineLight" className="normal-case tracking-[0.08em]">
                      {room.label}
                    </Badge>
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <h3 className="font-display text-[1.65rem] font-semibold leading-tight tracking-[-0.02em] text-cream-soft">
                      {room.label}
                    </h3>
                    <p className="mt-2 max-w-xs text-sm leading-6 text-cream-soft/72">
                      {room.caption}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-5">
            <article className="group relative overflow-hidden rounded-[2rem] border border-cream-soft/10 sm:rounded-[2.25rem]">
              <div className="relative aspect-[4/3] sm:aspect-[16/8] lg:aspect-[16/6]">
                <Image
                  src={outdoorPhoto.image}
                  alt={outdoorPhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 95vw, 90vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-espresso via-espresso/72 to-espresso/10" />
              </div>
              <div className="absolute inset-0 flex items-end p-6 sm:items-center sm:p-10 lg:p-14">
                <div className="max-w-lg">
                  <Badge variant="outlineLight">Outdoor</Badge>
                  <h3 className="mt-4 font-display text-3xl font-semibold leading-[1.05] tracking-[-0.025em] text-cream-soft sm:text-4xl lg:text-5xl">
                    Mampir dari luar juga betah.
                  </h3>
                  <p className="mt-3 max-w-md text-sm leading-6 text-cream-soft/68 sm:text-base">
                    Parkir luas dan akses gampang dari Jl. Prof. Dr. Suharso.
                    Begitu masuk, suasana hangatnya langsung terasa.
                  </p>
                  <Link
                    href="#lokasi"
                    className={buttonStyles({
                      variant: "outlineLight",
                      size: "md",
                      className: "mt-6",
                    })}
                  >
                    <MapPin className="h-4 w-4" />
                    Lihat lokasi
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
