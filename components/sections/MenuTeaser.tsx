import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const foodCategories = [
  "Main Course",
  "Toast",
  "Roti Bakar",
  "Indomie",
  "Snack",
  "Tambahan",
];
const drinkCategories = ["Hot Drink", "Coffee", "Non Coffee", "Tea", "Mojitos"];

export function MenuTeaser() {
  return (
    <section id="menu-teaser" className="relative bg-cream-soft py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Menu Athera"
            title="Dari yang gurih sampai yang bikin melek."
            description="Menu lengkap dengan harga jelas. Pilih yang berat buat makan, yang ringan buat nemenin nugas, atau yang segar buat ngobrol lama."
          />
          <Link
            href="/menu"
            className={buttonStyles({
              variant: "outline",
              size: "md",
              className: "hidden shrink-0 sm:inline-flex",
            })}
          >
            Buka menu lengkap
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2 lg:gap-6">
          <Reveal className="h-full">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-[2.25rem] border border-espresso/8 bg-cream p-6 shadow-[0_24px_60px_-42px_rgba(43,22,10,0.55)] sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-caramel/16 blur-2xl"
              />
              <div className="relative grid flex-1 gap-5 sm:grid-cols-[1.05fr_0.95fr] sm:items-center">
                <div className="flex flex-col items-start">
                  <Badge variant="soft">Food</Badge>
                  <h3 className="mt-4 font-display text-4xl font-semibold leading-[1.03] tracking-[-0.03em] text-espresso sm:text-[2.65rem]">
                    Lapar?
                    <br />
                    Ini tempatnya.
                  </h3>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-espresso/62">
                    Nasi, pasta, roti bakar, Indomie, sampai camilan buat
                    ngemil bareng.
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {foodCategories.map((category) => (
                      <li
                        key={category}
                        className="rounded-full border border-espresso/10 bg-cream-soft/65 px-3 py-1 text-xs font-semibold text-espresso/65"
                      >
                        {category}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/menu#food"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-maroon transition hover:gap-3"
                  >
                    Lihat menu food
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="relative mx-auto aspect-[5/4] w-full max-w-[360px] sm:max-w-none">
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-[80%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-caramel/18 blur-xl"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-caramel/25"
                  />
                  <Image
                    src="/images/menu/athera-platter.webp"
                    alt="Athera Platter berisi karaage, kentang, onion ring, dan sosis"
                    fill
                    sizes="(max-width: 1024px) 75vw, 28vw"
                    className="object-contain p-2 drop-shadow-[0_24px_25px_rgba(43,22,10,0.22)] transition duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal className="h-full">
            <article className="group paper-grain paper-grain-dark relative flex h-full flex-col overflow-hidden rounded-[2.25rem] bg-espresso p-6 text-cream-soft shadow-soft sm:p-8 lg:p-10">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-maroon/60 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-20 h-64 w-64 rounded-full bg-caramel/16 blur-3xl"
              />
              <div className="relative grid flex-1 gap-5 sm:grid-cols-[1.05fr_0.95fr] sm:items-center">
                <div className="flex flex-col items-start">
                  <Badge variant="outlineLight">Drink</Badge>
                  <h3 className="mt-4 font-display text-4xl font-semibold leading-[1.03] tracking-[-0.03em] text-cream-soft sm:text-[2.65rem]">
                    Haus?
                    <br />
                    Ada banyak pilihan.
                  </h3>
                  <p className="mt-4 max-w-sm text-sm leading-6 text-cream-soft/65">
                    Kopi, non-kopi, teh, boba, sampai mojitos segar buat
                    nemenin obrolan panjang.
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {drinkCategories.map((category) => (
                      <li
                        key={category}
                        className="rounded-full border border-cream-soft/14 bg-cream-soft/5 px-3 py-1 text-xs font-semibold text-cream-soft/72"
                      >
                        {category}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href="/menu#drink"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-caramel transition hover:gap-3 hover:text-cream-soft"
                  >
                    Lihat menu drink
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="relative mx-auto aspect-[5/4] w-full max-w-[360px] sm:max-w-none">
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-caramel/22 blur-xl"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 h-[86%] w-[86%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cream-soft/18"
                  />
                  <Image
                    src="/images/menu/ice-taro-latte.webp"
                    alt="Ice Taro Latte Athera Space"
                    fill
                    sizes="(max-width: 1024px) 75vw, 28vw"
                    className="object-contain p-2 drop-shadow-[0_24px_28px_rgba(0,0,0,0.42)] transition duration-700 ease-out group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
                  />
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        <div className="mt-9 sm:hidden">
          <Link
            href="/menu"
            className={buttonStyles({
              variant: "outline",
              size: "lg",
              className: "w-full",
            })}
          >
            Buka menu lengkap
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
