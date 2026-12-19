import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Car,
  Cigarette,
  CigaretteOff,
  Plug,
  Trees,
  Wifi,
  Wind,
} from "lucide-react";
import { facilities } from "@/data/facilities";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FacilityIcon } from "@/types";

const facilityIcons = {
  wind: Wind,
  "cigarette-off": CigaretteOff,
  cigarette: Cigarette,
  trees: Trees,
  wifi: Wifi,
  plug: Plug,
  car: Car,
} satisfies Record<FacilityIcon, typeof Wind>;

export function About() {
  return (
    <section id="tentang" className="relative overflow-hidden bg-cream py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-caramel/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <Reveal>
            <div className="relative mx-auto w-full max-w-[540px] pb-16 pr-8 sm:pb-20 sm:pr-16">
              <div
                aria-hidden="true"
                className="absolute -right-2 top-8 hidden h-44 w-44 rounded-full border border-dashed border-caramel/35 sm:block"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2.25rem] border-[10px] border-cream-soft bg-cream-deep shadow-soft">
                <Image
                  src="/images/rooms/non-smoke-area.webp"
                  alt="Area non-smoking Athera Space dengan sofa cokelat, meja kayu, dan dinding keramik putih."
                  fill
                  sizes="(max-width: 1024px) 82vw, 42vw"
                  className="object-cover transition duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className="absolute bottom-0 right-0 aspect-[4/5] w-[46%] overflow-hidden rounded-[1.85rem] border-[8px] border-cream-soft bg-cream-deep shadow-card">
                <Image
                  src="/images/rooms/side-area.webp"
                  alt="Area side Athera Space dengan meja dan kursi kayu serta pendingin ruangan."
                  fill
                  sizes="(max-width: 1024px) 40vw, 20vw"
                  className="object-cover transition duration-700 hover:scale-[1.03]"
                />
              </div>

              <div className="absolute left-0 top-8 -rotate-3 rounded-2xl border border-espresso/8 bg-cream-soft px-4 py-3 shadow-card sm:left-[-1.25rem] sm:top-12">
                <p className="font-display text-2xl font-semibold leading-none text-maroon">
                  Indoor & Outdoor
                </p>
                <p className="mt-1.5 text-[0.66rem] font-bold uppercase tracking-[0.19em] text-espresso/50">
                  Pilih suasana sesuai mood
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal>
            <SectionHeading
              eyebrow="Tentang Athera"
              title="Ruang yang bikin betah, bukan cuma singgah."
              description="Athera Space adalah ruang hangat di Purwokerto untuk berkumpul, berkarya, dan melepas penat. Dengan area indoor ber-AC, pilihan area smoking dan non-smoking, serta area outdoor, Athera hadir sebagai tempat yang nyaman untuk ngopi, nugas, atau menghabiskan waktu tanpa terburu-buru."
            />

            <div className="mt-8">
              <p className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-caramel-dark">
                Fasilitas yang bikin nyaman
              </p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {facilities.map((facility) => {
                  const Icon = facilityIcons[facility.icon];

                  return (
                    <li
                      key={facility.label}
                      className="flex items-center gap-3 rounded-2xl border border-espresso/8 bg-cream-soft/75 px-4 py-3 text-sm font-semibold text-espresso/82 shadow-[0_12px_32px_-26px_rgba(43,22,10,0.55)]"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-caramel/16 text-caramel-dark">
                        <Icon className="h-4 w-4" />
                      </span>
                      {facility.label}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#suasana"
                className={buttonStyles({ variant: "secondary", size: "md" })}
              >
                Lihat suasana
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/menu"
                className={buttonStyles({ variant: "outline", size: "md" })}
              >
                Intip menu
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
