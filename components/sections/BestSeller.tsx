import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { allMenuItems, menuCategories } from "@/data/menu";
import { buttonStyles } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatMenuPrice } from "@/lib/format";

const featuredOrder = [
  "lychee-tea-boba",
  "ricebowl-chicken-sambal-matah",
  "ricebowl-beef-blackpepper",
  "fettuccine-alfredo",
  "roti-bakar-cokelat",
  "athera-platter",
];

const cardTones = [
  "from-caramel/22 via-cream-deep to-cream-soft",
  "from-maroon/12 via-cream-deep to-cream-soft",
  "from-caramel/25 via-cream-soft to-cream-deep",
  "from-cream-deep via-cream-soft to-caramel/20",
  "from-caramel/18 via-cream-soft to-cream-deep",
  "from-maroon/10 via-cream-soft to-caramel/20",
];

export function BestSeller() {
  const items = featuredOrder
    .map((id) => allMenuItems.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section id="best-seller" className="relative bg-cream-soft py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Paling dicari"
            title="Yang bikin balik lagi."
            description="Enam menu bertanda bintang yang paling sering jadi alasan buat mampir lagi. Foto asli, porsi nyata, harga jujur."
          />
          <Link
            href="/menu"
            className={buttonStyles({
              variant: "outline",
              size: "md",
              className: "hidden shrink-0 sm:inline-flex",
            })}
          >
            Lihat menu lengkap
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {items.map((item, index) => {
            const category = menuCategories.find((entry) =>
              entry.items.some((entryItem) => entryItem.id === item.id),
            );

            return (
              <Reveal key={item.id} className="h-full">
                <article className="group flex h-full flex-col rounded-[2rem] border border-espresso/8 bg-cream p-3.5 shadow-[0_20px_50px_-34px_rgba(43,22,10,0.5)] transition duration-500 hover:-translate-y-1.5 hover:border-caramel/30 hover:shadow-card sm:p-4">
                  <div
                    className={`relative aspect-[5/4] overflow-hidden rounded-[1.55rem] bg-gradient-to-br ${cardTones[index % cardTones.length]}`}
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/45"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 bottom-4 h-8 rounded-full bg-espresso/12 blur-xl"
                    />
                    <div className="absolute left-4 top-4 z-10">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-3 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.12em] text-cream-soft shadow-sm">
                        <Star className="h-3 w-3 fill-current" />
                        Best Seller
                      </span>
                    </div>
                    <Image
                      src={item.image!}
                      alt={`${item.name} Athera Space`}
                      fill
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                      className="object-contain p-5 drop-shadow-[0_22px_20px_rgba(43,22,10,0.2)] transition duration-700 ease-out group-hover:scale-[1.04] sm:p-6"
                    />
                  </div>

                  <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        {category ? (
                          <p className="mb-1.5 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-caramel-dark">
                            {category.groupLabel} · {category.name}
                          </p>
                        ) : null}
                        <h3 className="font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.02em] text-espresso">
                          {item.name}
                        </h3>
                      </div>
                      <div className="shrink-0 text-right">
                        <p className="font-display text-lg font-semibold leading-none text-maroon">
                          {formatMenuPrice(item.price, item.prices)}
                        </p>
                        {item.prices ? (
                          <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-espresso/42">
                            M / L
                          </p>
                        ) : null}
                      </div>
                    </div>
                    <p className="mt-2.5 text-pretty text-sm leading-6 text-espresso/62">
                      {item.description}
                    </p>
                    <div className="mt-auto flex items-center justify-between border-t border-espresso/8 pt-4 text-xs font-semibold text-espresso/50">
                      <span>Tersedia di menu</span>
                      <ArrowRight className="h-3.5 w-3.5 text-caramel-dark transition group-hover:translate-x-1" />
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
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
            Lihat menu lengkap
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
