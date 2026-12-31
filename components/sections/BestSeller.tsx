"use client";

import { useRef, useState, type TouchEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  RiArrowLeftLine,
  RiArrowRightLine,
  RiStarFill,
} from "@remixicon/react";
import { allMenuItems, menuCategories } from "@/data/menu";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { formatRupiah } from "@/lib/format";

const featuredOrder = [
  "lychee-tea-boba",
  "ricebowl-chicken-sambal-matah",
  "ricebowl-beef-blackpepper",
  "fettuccine-alfredo",
  "roti-bakar-cokelat",
  "athera-platter",
];

const cardTones = [
  "from-white via-cream to-cream",
  "from-cream via-white to-cream",
  "from-cream via-cream to-white",
  "from-white via-white to-cream",
  "from-cream via-cream to-cream",
  "from-white via-cream to-white",
];

const controlsButtonClass =
  "inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 bg-espresso text-cream transition hover:border-cream hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-espresso";

export function BestSeller() {
  const items = featuredOrder
    .map((id) => allMenuItems.find((item) => item.id === id))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const [active, setActive] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = items.length;
  const activeItem = items[active];

  if (!activeItem || count === 0) return null;

  const activeCategory = menuCategories.find((entry) =>
    entry.items.some((entryItem) => entryItem.id === activeItem.id),
  );
  const menuHref = activeCategory ? `/menu#${activeCategory.id}` : "/menu";
  const priceLabel = activeItem.prices
    ? `${formatRupiah(Math.min(activeItem.prices.M, activeItem.prices.L))} (M)/(L)`
    : formatRupiah(activeItem.price ?? 0);

  const goTo = (index: number) => {
    setActive(((index % count) + count) % count);
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const delta = (event.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 40) return;
    goTo(active + (delta < 0 ? 1 : -1));
  };

  return (
    <section
      className="relative overflow-hidden bg-espresso py-14 text-cream sm:py-16 lg:py-20"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Best Seller"
          eyebrowIcon={<RiStarFill className="h-3.5 w-3.5 fill-current" />}
          title="Biar nggak bingung, ini favoritnya."
          description="Menu yang paling sering dipesan pengunjung kita."
          tone="light"
          className="w-full max-w-none"
          titleClassName="lg:whitespace-nowrap"
        />

        <div className="mt-7 lg:mt-9">
          <div className="grid items-center gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
            <div
              className="relative h-[270px] touch-pan-y select-none sm:h-[330px] lg:h-[370px]"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {items.map((item, index) => {
                let diff = index - active;
                if (diff > count / 2) diff -= count;
                if (diff < -count / 2) diff += count;

                const isActive = diff === 0;
                const isPrev = diff === -1;
                const isNext = diff === 1;
                const isVisible = isActive || isPrev || isNext;

                const position = isActive
                  ? "z-20 translate-x-0 scale-100 opacity-100"
                  : isPrev
                    ? "z-10 -translate-x-[22%] scale-[0.78] opacity-45 sm:-translate-x-[28%]"
                    : isNext
                      ? "z-10 translate-x-[22%] scale-[0.78] opacity-45 sm:translate-x-[28%]"
                      : "z-0 translate-x-0 scale-75 opacity-0";

                const cardInner = (
                  <>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/45"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-8 bottom-4 h-8 rounded-full bg-espresso/12 blur-xl"
                    />
                    {item.image ? (
                      <Image
                        src={item.image}
                        alt={`${item.name} Athera Space`}
                        fill
                        sizes="(max-width: 640px) 60vw, (max-width: 1024px) 50vw, 320px"
                        className="object-contain p-5 drop-shadow-[0_22px_20px_rgba(43,22,10,0.2)] transition duration-700 ease-out sm:p-6"
                      />
                    ) : (
                      <span className="relative px-8 text-center font-display text-[18px] font-semibold text-espresso lg:text-[20px]">
                        {item.name}
                      </span>
                    )}
                  </>
                );

                return (
                  <div
                    key={item.id}
                    className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-500 ease-out ${position}`}
                  >
                    {isActive ? (
                      <div
                        aria-label={`${item.name} - ${item.description}`}
                        className={`relative flex aspect-square w-[70%] max-w-[300px] items-center justify-center overflow-hidden rounded-[2rem] border border-espresso/8 bg-gradient-to-br shadow-[0_28px_60px_-34px_rgba(43,22,10,0.55)] sm:w-[72%] sm:max-w-[320px] sm:rounded-[2.25rem] ${cardTones[index % cardTones.length]}`}
                      >
                        {cardInner}
                      </div>
                    ) : (
                      <button
                        type="button"
                        tabIndex={isVisible ? 0 : -1}
                        aria-label={`Tampilkan ${item.name}`}
                        onClick={() => goTo(index)}
                        className={`relative flex aspect-square w-[70%] max-w-[300px] items-center justify-center overflow-hidden rounded-[2rem] border border-espresso/8 bg-gradient-to-br sm:w-[72%] sm:max-w-[320px] sm:rounded-[2.25rem] ${cardTones[index % cardTones.length]} ${
                          isVisible
                            ? "pointer-events-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-espresso"
                            : "pointer-events-none"
                        }`}
                      >
                        {cardInner}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col items-start">
              <div key={activeItem.id} className="carousel-enter flex flex-col items-start">
                <h3 className="font-display text-[18px] font-semibold leading-[1.15] tracking-[-0.02em] text-cream lg:text-[20px]">
                  <Link
                    href={menuHref}
                    className="rounded-sm transition hover:text-cream/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-4 focus-visible:ring-offset-espresso"
                  >
                    {activeItem.name}
                  </Link>
                </h3>
                <p className="mt-2.5 max-w-md text-[16px] leading-6 text-cream/70 lg:text-[18px] lg:leading-7">
                  {activeItem.description}
                </p>
                <p className="mt-4 font-display text-[18px] font-semibold leading-none text-cream lg:text-[20px]">
                  {priceLabel}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-center gap-4 lg:mt-7">
            <button
              type="button"
              aria-label="Menu sebelumnya"
              onClick={() => goTo(active - 1)}
              className={controlsButtonClass}
            >
              <RiArrowLeftLine aria-hidden="true" className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1.5">
              {items.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Tampilkan ${item.name}`}
                  aria-current={index === active ? "true" : undefined}
                  onClick={() => goTo(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-espresso ${
                    index === active
                      ? "w-5 bg-cream"
                      : "w-1.5 bg-cream/25 hover:bg-cream/50"
                  }`}
                />
              ))}
            </div>

            <button
              type="button"
              aria-label="Menu berikutnya"
              onClick={() => goTo(active + 1)}
              className={controlsButtonClass}
            >
              <RiArrowRightLine aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

