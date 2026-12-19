import Image from "next/image";
import { Star } from "lucide-react";
import type { MenuItem as MenuItemType } from "@/types";
import { cn, formatMenuPrice, formatRupiah } from "@/lib/format";

type MenuItemProps = {
  item: MenuItemType;
  variant: "card" | "row";
};

function Price({ item, compact = false }: { item: MenuItemType; compact?: boolean }) {
  if (item.prices) {
    return (
      <div className="flex flex-col items-end gap-1 text-right">
        <p
          className={cn(
            "flex items-baseline gap-1.5 whitespace-nowrap font-display font-semibold leading-none text-maroon",
            compact ? "text-[0.95rem]" : "text-base",
          )}
        >
          <span className="font-sans text-[0.58rem] font-bold uppercase tracking-[0.1em] text-espresso/45">
            M
          </span>
          {formatRupiah(item.prices.M)}
        </p>
        <p
          className={cn(
            "flex items-baseline gap-1.5 whitespace-nowrap font-display font-semibold leading-none text-maroon",
            compact ? "text-[0.95rem]" : "text-base",
          )}
        >
          <span className="font-sans text-[0.58rem] font-bold uppercase tracking-[0.1em] text-espresso/45">
            L
          </span>
          {formatRupiah(item.prices.L)}
        </p>
      </div>
    );
  }

  return (
    <p
      className={cn(
        "whitespace-nowrap font-display font-semibold leading-none text-maroon",
        compact ? "text-[0.95rem]" : "text-base",
      )}
    >
      {formatMenuPrice(item.price)}
    </p>
  );
}

function BestSellerMark({ small = false }: { small?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-maroon/9 font-bold uppercase tracking-[0.09em] text-maroon",
        small ? "px-2 py-0.5 text-[0.58rem]" : "px-2.5 py-1 text-[0.62rem]",
      )}
    >
      <Star aria-hidden="true" className="h-2.5 w-2.5 fill-current" />
      Best Seller
    </span>
  );
}

export function MenuItem({ item, variant }: MenuItemProps) {
  if (variant === "card") {
    return (
      <article className="group flex h-full min-w-0 gap-3 rounded-[1.65rem] border border-espresso/8 bg-cream-soft p-3 shadow-[0_18px_45px_-36px_rgba(43,22,10,0.55)] transition duration-500 hover:-translate-y-1 hover:border-caramel/30 hover:shadow-card sm:gap-4 sm:p-4">
        <div className="relative aspect-square w-[92px] shrink-0 self-center overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-caramel/24 via-cream-deep to-cream-soft sm:w-[124px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/45"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-2 h-4 rounded-full bg-espresso/12 blur-lg"
          />
          <Image
            src={item.image!}
            alt={`${item.name} Athera Space`}
            fill
            sizes="(max-width: 640px) 92px, 124px"
            className="object-contain p-2 drop-shadow-[0_14px_12px_rgba(43,22,10,0.18)] transition duration-700 ease-out group-hover:scale-[1.05] sm:p-2.5"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col py-1">
          <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-1.5">
            <h4 className="text-balance font-display text-[1.15rem] font-semibold leading-[1.15] tracking-[-0.02em] text-espresso sm:text-[1.25rem]">
              {item.name}
            </h4>
            {item.bestSeller ? <BestSellerMark small /> : null}
          </div>
          <p className="mt-1.5 text-pretty text-xs leading-5 text-espresso/58 sm:text-[0.82rem] sm:leading-6">
            {item.description}
          </p>
          <div className="mt-auto flex items-end justify-end pt-3">
            <Price item={item} compact />
          </div>
        </div>
      </article>
    );
  }

  return (
    <li className="flex min-w-0 items-start gap-4 border-b border-espresso/8 py-3.5">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <h4 className="font-semibold leading-snug text-espresso">{item.name}</h4>
          {item.bestSeller ? <BestSellerMark small /> : null}
        </div>
        <p className="mt-0.5 text-pretty text-[0.82rem] leading-5 text-espresso/55 sm:text-sm">
          {item.description}
        </p>
      </div>
      <div className="shrink-0 pt-0.5">
        <Price item={item} compact />
      </div>
    </li>
  );
}
