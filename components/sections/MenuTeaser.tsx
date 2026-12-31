import Image from "next/image";
import Link from "next/link";
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiPushpinLine,
} from "@remixicon/react";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { MenuItem } from "@/types";

const foodCategories = [
  "Main Course",
  "Toast",
  "Roti Bakar",
  "Indomie",
  "Snack",
  "Tambahan",
];
const drinkCategories = ["Hot Drink", "Coffee", "Non Coffee", "Tea", "Mojitos"];

export function MenuTeaser({ food, drink }: { food?: MenuItem; drink?: MenuItem }) {
  return (
    <section
      className="relative bg-cream py-20 sm:py-[86px] lg:py-[92px]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Menu"
          eyebrowIcon={<RiPushpinLine className="h-3.5 w-3.5 lg:h-4 lg:w-4" />}
          title="Beragam pilihan, kamu yang tentukan."
          description="Pilih yang berat buat makan, yang ringan buat nemenin nugas, atau yang segar buat ngobrol lama."
          className="w-full max-w-none"
          titleClassName="lg:whitespace-nowrap"
          descriptionClassName="lg:whitespace-nowrap"
        />

        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2 lg:gap-6">
          <Reveal className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-espresso/8 bg-white p-6 shadow-[0_24px_60px_-42px_rgba(43,22,10,0.55)] sm:p-8 lg:p-10">
              <div className="relative grid flex-1 gap-5 sm:grid-cols-[1.05fr_0.95fr] sm:items-center">
                <div className="flex flex-col items-start">
                  <h3 className="relative z-10 whitespace-nowrap font-display text-[18px] font-semibold leading-[1.15] tracking-[-0.02em] text-espresso lg:text-[20px]">
                    Lapar? Ada banyak pilihan.
                  </h3>
                  <p className="mt-4 max-w-sm text-[16px] leading-6 text-espresso/65 lg:text-[18px] lg:leading-7">
                    Nasi, pasta, roti bakar, Indomie, sampai camilan buat
                    ngemil bareng.
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {foodCategories.map((category) => (
                      <li
                        key={category}
                        className="rounded-full border border-espresso/10 bg-cream px-3 py-1 text-[14px] font-semibold text-espresso/65 lg:text-[16px]"
                      >
                        {category}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/menu#food"
                    className="mt-7 inline-flex items-center gap-2 text-[14px] font-bold text-espresso transition hover:gap-3 lg:text-[16px]"
                  >
                    Lihat menu food
                    <RiArrowRightLine className="h-4 w-4" />
                  </Link>
                </div>
                <div className="relative mx-auto aspect-[5/4] w-full max-w-[360px] sm:max-w-none lg:-ml-2 lg:aspect-square lg:w-[calc(100%+1.5rem)]">
                  {food?.image && <Image
                    src={food.image}
                    alt={food.name}
                    unoptimized={food.image.startsWith("/media/")}
                    fill
                    sizes="(max-width: 1024px) 75vw, 28vw"
                    className="object-contain p-2 drop-shadow-[0_24px_25px_rgba(43,22,10,0.22)] transition duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03] lg:p-0"
                  />}
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[2.25rem] bg-espresso p-6 text-cream shadow-soft sm:p-8 lg:p-10">
              <div className="relative grid flex-1 gap-5 sm:grid-cols-[1.05fr_0.95fr] sm:items-center">
                <div className="flex flex-col items-start">
                  <h3 className="font-display text-[18px] font-semibold leading-[1.15] tracking-[-0.02em] text-cream lg:text-[20px]">
                    Haus? Ada banyak pilihan.
                  </h3>
                  <p className="mt-4 max-w-sm text-[16px] leading-6 text-cream/70 lg:text-[18px] lg:leading-7">
                    Kopi, non-kopi, teh, boba, sampai mojitos segar buat
                    nemenin obrolan panjang.
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {drinkCategories.map((category) => (
                      <li
                        key={category}
                        className="rounded-full border border-cream/15 bg-cream/5 px-3 py-1 text-[14px] font-semibold text-cream/75 lg:text-[16px]"
                      >
                        {category}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/menu#drink"
                    className="mt-7 inline-flex items-center gap-2 text-[14px] font-bold text-cream transition hover:gap-3 hover:text-white lg:text-[16px]"
                  >
                    Lihat menu drink
                    <RiArrowRightLine className="h-4 w-4" />
                  </Link>
                </div>
                <div className="relative mx-auto aspect-[5/4] w-full max-w-[360px] sm:max-w-none lg:-ml-2 lg:aspect-square lg:w-[calc(100%+1.5rem)]">
                  {drink?.image && <Image
                    src={drink.image}
                    alt={drink.name}
                    unoptimized={drink.image.startsWith("/media/")}
                    fill
                    sizes="(max-width: 1024px) 75vw, 28vw"
                    className="object-contain p-2 drop-shadow-[0_24px_28px_rgba(0,0,0,0.42)] transition duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03] lg:p-0"
                  />}
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        <div className="mt-9 lg:hidden">
          <Link
            href="/menu"
            className={buttonStyles({
              variant: "outline",
              size: "lg",
              className: "w-full",
            })}
          >
            Buka menu lengkap
            <RiArrowRightUpLine className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
