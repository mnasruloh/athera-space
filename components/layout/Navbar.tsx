"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/data/site";
import { buttonStyles } from "@/components/ui/Button";

type NavbarProps = {
  minimal?: boolean;
};

function Wordmark() {
  return (
    <span className="flex flex-col leading-none">
      <span className="font-display text-[1.9rem] font-semibold lowercase leading-none tracking-[-0.045em] text-espresso">
        athera
      </span>
      <span className="mt-0.5 text-[0.55rem] font-bold uppercase tracking-[0.22em] text-espresso/55">
        by TemanNongkrong
      </span>
    </span>
  );
}

export function Navbar({ minimal = false }: NavbarProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-espresso/8 bg-cream/88 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.6rem] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link
          href="/#beranda"
          aria-label="Athera Space — kembali ke beranda"
          className="shrink-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
        >
          <Wordmark />
        </Link>

        {minimal ? (
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href="/"
              className="rounded-full px-3 py-2 text-sm font-semibold text-espresso/75 transition hover:bg-espresso/5 hover:text-espresso"
            >
              Beranda
            </Link>
            <Link
              href="/#reservasi"
              className={buttonStyles({ variant: "primary", size: "sm" })}
            >
              Reservasi
            </Link>
          </div>
        ) : (
          <>
            <nav
              aria-label="Navigasi utama"
              className="hidden items-center gap-1 lg:flex"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="group relative rounded-full px-3.5 py-2 text-sm font-semibold text-espresso/72 transition hover:text-espresso"
                >
                  {link.label}
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-px origin-left scale-x-0 bg-caramel transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <Link
                href="/#reservasi"
                className={buttonStyles({ variant: "primary", size: "sm" })}
              >
                Reservasi Tempat
              </Link>
            </div>

            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-espresso/15 bg-cream-soft text-espresso transition hover:border-caramel hover:text-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel lg:hidden"
              aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </>
        )}
      </div>

      {!minimal && open ? (
        <div
          id="mobile-navigation"
          className="border-t border-espresso/8 bg-cream-soft px-5 py-5 shadow-card lg:hidden"
        >
          <nav aria-label="Navigasi mobile" className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-base font-semibold text-espresso transition hover:bg-cream"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#reservasi"
              onClick={() => setOpen(false)}
              className={buttonStyles({
                variant: "primary",
                size: "lg",
                className: "mt-3 w-full",
              })}
            >
              Reservasi Tempat
            </Link>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
