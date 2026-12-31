"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { RiHome5Line, RiPriceTag3Line, RiRestaurantLine } from "@remixicon/react";
import { cn } from "@/lib/format";

const adminLinks = [
  { href: "/admin/beranda", title: "Beranda", icon: RiHome5Line },
  { href: "/admin/menu", title: "Menu", icon: RiRestaurantLine },
  { href: "/admin/promo", title: "Promo", icon: RiPriceTag3Line },
];

export function AdminNav({ mobile = false }: { mobile?: boolean }) {
  const path = usePathname();
  const activeIndex = adminLinks.findIndex(({ href }) => path === href);
  return (
    <nav
      aria-label="Navigasi admin"
      className={mobile
        ? "fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom,0px))] z-30 mx-auto grid h-[3.375rem] max-w-[23rem] grid-cols-3 rounded-full border border-white/75 bg-cream/75 bg-linear-to-b from-white/60 to-white/15 p-1 shadow-[0_9px_26px_-12px_rgba(43,22,10,0.38),inset_0_1px_0_rgba(255,255,255,0.72)] backdrop-blur-xl backdrop-saturate-150 lg:hidden"
        : "hidden gap-1 lg:grid"}
    >
      {mobile && activeIndex >= 0 && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-1 grid grid-cols-3">
          <span
            className="rounded-full border border-white/75 bg-espresso/10 shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)] motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out"
            style={{ transform: `translateX(${activeIndex * 100}%)` }}
          />
        </span>
      )}
      {adminLinks.map(({ href, title, icon: Icon }, index) => (
        <Link
          key={href}
          href={href}
          aria-current={index === activeIndex ? "page" : undefined}
          className={cn(
            "flex min-w-0 items-center rounded-full font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-espresso",
            mobile ? "relative justify-center gap-1.5 px-1 text-[14px] leading-5" : "justify-between gap-2 py-2 text-[16px]",
            index === activeIndex ? "text-espresso" : "text-espresso/65 hover:text-espresso",
          )}
        >
          {mobile && <Icon size={17} aria-hidden="true" className="shrink-0" />}
          <span>{title}</span>
          {!mobile && index === activeIndex && <span aria-hidden="true" className="size-1.5 rounded-full bg-espresso" />}
        </Link>
      ))}
    </nav>
  );
}
