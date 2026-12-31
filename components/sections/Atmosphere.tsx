import Image from "next/image";
import {
  RiDoorOpenLine,
  RiFireLine,
  RiForbidLine,
  RiMoonClearLine,
  RiPlugLine,
  RiPushpinLine,
  RiTreeLine,
  RiWifiLine,
  RiWindyLine,
} from "@remixicon/react";
import { facilities } from "@/data/facilities";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FacilityIcon, RoomPhoto } from "@/types";

const facilityIcons = {
  wind: RiWindyLine,
  "cigarette-off": RiForbidLine,
  cigarette: RiFireLine,
  trees: RiTreeLine,
  wifi: RiWifiLine,
  plug: RiPlugLine,
  toilet: RiDoorOpenLine,
  mushola: RiMoonClearLine,
} satisfies Record<FacilityIcon, typeof RiWindyLine>;

export function Atmosphere({ photos }: { photos: RoomPhoto[] }) {
  return (
    <section
      id="suasana"
      className="relative overflow-hidden bg-espresso py-[70px] text-cream sm:py-[86px] lg:py-[92px]"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Ruangan Kita"
          eyebrowIcon={<RiPushpinLine className="h-3.5 w-3.5 lg:h-4 lg:w-4" />}
          title="Didesain untuk kebutuhan dan kenyamananmu."
          description="Mau fokus nugas, ngobrol bareng, atau cari udara segar, semuanya ada tempatnya."
          tone="light"
          className="max-w-none"
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-14 lg:grid-cols-4">
          {photos.map((room, index) => (
            <Reveal key={room.id} className="h-full">
              <article className="group relative h-full min-h-[380px] overflow-hidden rounded-[2rem] border border-cream/10 bg-espresso shadow-card sm:min-h-[420px] lg:min-h-[470px]">
                <Image
                  src={room.image}
                  unoptimized={room.image.startsWith("/media/")}
                  alt={room.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                  quality={90}
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/28 to-transparent" />
                <div className="absolute inset-x-0 top-0 flex items-center p-4 sm:p-5">
                  <span className="inline-flex h-9 min-w-9 items-center justify-center rounded-full border border-cream/25 bg-espresso/50 px-2.5 text-[14px] font-bold tracking-[0.14em] text-cream backdrop-blur lg:text-[16px]">
                    0{index + 1}
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <h3 className="font-display text-[18px] font-semibold leading-tight tracking-[-0.02em] text-cream lg:text-[20px]">
                    {room.label}
                  </h3>
                  <p className="mt-2 max-w-xs text-[14px] leading-6 text-cream/70 lg:text-[16px] lg:leading-7">
                    {room.caption}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <ul className="mt-8 grid grid-cols-3 gap-2 min-[390px]:grid-cols-[repeat(3,minmax(max-content,1fr))] sm:flex sm:flex-wrap sm:items-center sm:gap-2.5 lg:mt-10 lg:gap-3">
          {facilities.map((facility) => {
            const Icon = facilityIcons[facility.icon];

            return (
              <li
                key={facility.label}
                className="flex items-center gap-1.5 rounded-2xl border border-cream/20 px-2 py-2 text-[14px] font-semibold leading-5 text-cream/85 max-[389px]:flex-col max-[389px]:items-start min-[375px]:px-2.5 sm:inline-flex sm:gap-2 sm:rounded-full sm:px-3 sm:leading-none lg:px-3.5 lg:text-[16px]"
              >
                <Icon className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                <span className="min-[390px]:whitespace-nowrap">{facility.label}</span>
              </li>
            );
          })}
        </ul>

        <p className="mt-6 w-full max-w-none text-[16px] leading-7 text-cream/70 lg:text-[18px] lg:leading-8">
          Buat kamu mahasiswa atau pekerja WFC, fasilitas di atas cukup membantu
          kenyamanan kamu, bukan? Tenang aja!
        </p>
      </div>
    </section>
  );
}
