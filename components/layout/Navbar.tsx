"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  RiArrowDownSLine,
  RiCloseLine,
  RiMenuLine,
} from "@remixicon/react";
import { mobileNavLinks, navLinks } from "@/data/site";
import { buttonStyles } from "@/components/ui/Button";
import { cn } from "@/lib/format";

type NavbarProps = {
  minimal?: boolean;
  menuPage?: boolean;
};

export function Navbar({ minimal = false, menuPage = false }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopMenuOpen, setDesktopMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const desktopMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMobileOpen(false);
      setDesktopMenuOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!desktopMenuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!desktopMenuRef.current?.contains(event.target as Node)) {
        setDesktopMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [desktopMenuOpen]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileOpen(false);
      } else {
        setDesktopMenuOpen(false);
      }
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileMenuOpen(false);
  };
  const SectionLink = menuPage ? Link : "a";
  const CategoryLink = menuPage ? "a" : Link;

  return (
    <>
      <header className={cn(
        "sticky top-0 z-50 h-[var(--navbar-height)] border-espresso/8",
        menuPage ? "bg-cream lg:border-b" : "border-b bg-cream/88 backdrop-blur-xl",
      )}>
        <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <Link
            href="/#beranda"
            aria-label="Athera Space — kembali ke beranda"
            onClick={() => {
              closeMobile();
              setDesktopMenuOpen(false);
            }}
            className="shrink-0 justify-self-start rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-4 focus-visible:ring-offset-cream"
          >
            <Image
              src="/images/brand/logo-athera.png"
              alt="Athera Space by TemanNongkrong"
              width={1400}
              height={465}
              priority
              sizes="96px"
              className="h-8 w-auto"
            />
          </Link>

          {minimal ? (
            <Link
              href="/"
              className="rounded-full px-3 py-2 text-[14px] font-semibold text-espresso/75 transition hover:bg-espresso/5 hover:text-espresso lg:text-[16px]"
            >
              Beranda
            </Link>
          ) : (
            <>
              <nav
                aria-label="Navigasi utama"
                className="hidden items-center gap-1 lg:flex"
              >
                {navLinks.map((link) =>
                  link.children ? (
                    <div
                      key={link.label}
                      ref={desktopMenuRef}
                      className="relative"
                    >
                      <button
                        type="button"
                        aria-expanded={desktopMenuOpen}
                        aria-controls="desktop-menu-dropdown"
                        onClick={() => setDesktopMenuOpen((value) => !value)}
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso lg:text-[16px]",
                          desktopMenuOpen
                            ? "bg-espresso text-cream"
                            : "text-espresso/72 hover:bg-espresso/5 hover:text-espresso",
                        )}
                      >
                        {link.label}
                        <RiArrowDownSLine
                          aria-hidden="true"
                          className={cn(
                            "h-4 w-4 transition-transform duration-300",
                            desktopMenuOpen && "rotate-180",
                          )}
                        />
                      </button>

                      {desktopMenuOpen ? (
                        <div
                          id="desktop-menu-dropdown"
                          className="absolute left-1/2 top-full z-50 mt-3 w-48 -translate-x-1/2 rounded-[1.5rem] border border-espresso/10 bg-white p-2.5 shadow-soft"
                        >
                          <span
                            aria-hidden="true"
                            className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 rounded-[2px] border-l border-t border-espresso/10 bg-white"
                          />
                          <div className="relative flex flex-col gap-0.5">
                            {link.children.map((child) => (
                              <CategoryLink
                                key={child.href}
                                href={child.href}
                                {...(!menuPage && { scroll: false })}
                                onClick={() => setDesktopMenuOpen(false)}
                                className="block rounded-xl px-4 py-3 text-[14px] font-semibold text-espresso/80 transition hover:bg-cream hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso lg:text-[16px]"
                              >
                                {child.label}
                              </CategoryLink>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  ) : (
                    <SectionLink
                      key={link.href}
                      href={menuPage ? link.href : link.href.replace(/^\/#/, "#")}
                      onClick={() => setDesktopMenuOpen(false)}
                      className="rounded-full px-3.5 py-2 text-[14px] font-semibold text-espresso/72 transition hover:bg-espresso/5 hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso lg:text-[16px]"
                    >
                      {link.label}
                    </SectionLink>
                  ),
                )}
              </nav>

              <div className="hidden items-center gap-3 lg:flex">
                <SectionLink
                  href={menuPage ? "/#reservasi" : "#reservasi"}
                  onClick={() => setDesktopMenuOpen(false)}
                  className={buttonStyles({
                    variant: "primary",
                    size: "sm",
                  })}
                >
                  Reservasi Tempat
                </SectionLink>
              </div>

            </>
          )}

          {!minimal ? (
            <button
              type="button"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-2xl border bg-transparent text-espresso transition hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso lg:hidden",
                mobileOpen
                  ? "border-espresso/40"
                  : "border-espresso/25 hover:border-espresso/45",
              )}
              aria-label={
                mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
              }
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              onClick={() => {
                setMobileOpen((value) => !value);
                setMobileMenuOpen(false);
              }}
            >
              {mobileOpen ? (
                <RiCloseLine className="h-5 w-5" />
              ) : (
                <RiMenuLine className="h-5 w-5" />
              )}
            </button>
          ) : null}
        </div>
      </header>

      {!minimal && mobileOpen ? (
        <div
          id="mobile-navigation"
          className="fixed inset-x-0 top-[var(--navbar-height)] z-[45] border-b border-espresso/8 bg-cream px-2 pb-8 pt-5 shadow-[0_20px_45px_-30px_rgba(43,22,10,0.4)] lg:hidden"
        >
          <nav
            aria-label="Navigasi mobile"
            className="mx-auto flex max-w-7xl flex-col gap-1"
          >
            {mobileNavLinks.map((link) =>
              link.children ? (
                <div key={link.label}>
                  <button
                    type="button"
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-menu-dropdown"
                    onClick={() => setMobileMenuOpen((value) => !value)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-2xl px-3 py-4 text-left text-[16px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso",
                      mobileMenuOpen
                        ? "bg-espresso text-cream"
                        : "text-espresso hover:bg-espresso/5",
                    )}
                  >
                    {link.label}
                    <RiArrowDownSLine
                      aria-hidden="true"
                      className={cn(
                        "h-5 w-5 transition-transform duration-300",
                        mobileMenuOpen && "rotate-180",
                      )}
                    />
                  </button>

                  {mobileMenuOpen ? (
                    <div
                      id="mobile-menu-dropdown"
                      className="mt-1 rounded-2xl border border-espresso/8 bg-white/60 p-1"
                    >
                      {link.children.map((child) => (
                        <CategoryLink
                          key={child.href}
                          href={child.href}
                          {...(!menuPage && { scroll: false })}
                          onClick={closeMobile}
                          className="group block rounded-xl px-[7px] py-3.5 text-[16px] font-medium leading-6 text-espresso/80 transition-colors hover:text-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
                        >
                          <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-espresso">
                            {child.label}
                          </span>
                        </CategoryLink>
                      ))}
                    </div>
                  ) : null}
                </div>
              ) : (
                <SectionLink
                  key={link.href}
                  href={link.href}
                  onClick={closeMobile}
                  className="rounded-2xl px-3 py-4 text-[16px] font-semibold text-espresso transition hover:bg-espresso/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso"
                >
                  {link.label}
                </SectionLink>
              ),
            )}
          </nav>
        </div>
      ) : null}
    </>
  );
}
