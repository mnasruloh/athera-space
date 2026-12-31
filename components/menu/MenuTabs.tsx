"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { RiArrowDownSLine } from "@remixicon/react";
import type { MenuGroup } from "@/types";
import { cn } from "@/lib/format";
import { MenuCategory } from "@/components/menu/MenuCategory";

const mobileControlClass =
  "inline-flex h-10 items-center justify-center rounded-full px-1 text-[14px] leading-4 min-[360px]:px-2 min-[390px]:px-[10px] min-[430px]:px-[14px] sm:px-5";

export function MenuTabs({ menuGroups }: { menuGroups: MenuGroup[] }) {
  const [menuAnchor, setMenuAnchor] = useState<string | null>(null);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const categoryDropdown = useRef<HTMLDivElement>(null);

  const activeGroup =
    menuGroups.find(
      (group) => group.id === menuAnchor || group.categories.some((category) => category.id === menuAnchor),
    ) ?? menuGroups[0];
  const activeCategory =
    activeGroup.categories.find((category) => category.id === menuAnchor) ?? activeGroup.categories[0];
  const [firstCategory, ...otherCategories] = activeGroup.categories;
  const dropdownLabel = activeCategory.id === firstCategory.id ? "Lainnya" : activeCategory.name;

  useLayoutEffect(() => {
    const readMenuAnchor = () => {
      const hash = window.location.hash.slice(1);
      const isMenuAnchor = menuGroups.some(
        (group) => group.id === hash || group.categories.some((category) => category.id === hash),
      );
      if (isMenuAnchor) setMenuAnchor(hash);
    };

    readMenuAnchor();
    window.addEventListener("hashchange", readMenuAnchor);
    return () => window.removeEventListener("hashchange", readMenuAnchor);
  }, [menuGroups]);

  useLayoutEffect(() => {
    if (!menuAnchor) return;

    const target = document.getElementById(menuAnchor);
    if (!target || target.closest("[hidden]")) return;

    target.scrollIntoView({
      block: "start",
      behavior: menuAnchor === activeGroup.id ? "instant" : "auto",
    });
  }, [menuAnchor, activeGroup.id]);

  useEffect(() => {
    if (!categoryOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!categoryDropdown.current?.contains(event.target as Node)) setCategoryOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setCategoryOpen(false);
      categoryDropdown.current?.querySelector("button")?.focus();
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [categoryOpen]);

  return (
    <div
      id="daftar-menu"
      className="scroll-mt-[calc(0px-var(--menu-tabs-overlap))] [--menu-tabs-height:75px] [--menu-tabs-overlap:8px] lg:[--menu-tabs-overlap:0px]"
    >
      {/* The top padding lets the cream background overlap the navbar without moving the controls. */}
      <div className="sticky top-[calc(var(--navbar-height)-var(--menu-tabs-overlap))] z-40 h-[calc(var(--menu-tabs-height)+var(--menu-tabs-overlap))] border-b border-espresso/8 bg-cream pt-[var(--menu-tabs-overlap)]">
        <div className="mx-auto flex h-full max-w-7xl items-center gap-[7px] px-1.5 min-[360px]:px-3 sm:px-8">
          <nav
            aria-label="Pilihan Food dan Drink"
            className="flex shrink-0 gap-[7px] rounded-full border border-espresso/10 bg-white p-1 shadow-[0_10px_30px_-24px_rgba(43,22,10,0.55)]"
          >
            {menuGroups.map((group) => {
              const active = group.id === activeGroup.id;

              return (
                <a
                  key={group.id}
                  href={`#${group.id}`}
                  aria-current={active ? "true" : undefined}
                  onClick={() => setCategoryOpen(false)}
                  className={cn(
                    mobileControlClass,
                    "font-bold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso lg:h-auto lg:py-2 lg:text-[16px] lg:leading-normal",
                    active ? "bg-espresso text-cream shadow-sm" : "text-espresso/55 hover:text-espresso",
                  )}
                >
                  {group.label}
                </a>
              );
            })}
          </nav>

          <span aria-hidden="true" className="h-6 w-px shrink-0 bg-espresso/10" />

          <nav
            aria-label={`Kategori ${activeGroup.label} mobile`}
            className="flex min-w-0 flex-1 items-center gap-[7px] min-[480px]:flex-none lg:hidden"
          >
            <a
              href={`#${firstCategory.id}`}
              aria-current={activeCategory.id === firstCategory.id ? "location" : undefined}
              onClick={() => setCategoryOpen(false)}
              className={cn(
                mobileControlClass,
                "shrink-0 whitespace-nowrap text-center font-semibold transition focus-visible:outline-2 focus-visible:outline-espresso",
                activeCategory.id === firstCategory.id ? "bg-espresso text-cream" : "text-espresso/70 hover:bg-espresso/5",
              )}
            >
              {firstCategory.name}
            </a>
            <div ref={categoryDropdown} className="relative min-w-0">
              <button
                type="button"
                aria-expanded={categoryOpen}
                aria-controls="mobile-menu-categories"
                onClick={() => setCategoryOpen((open) => !open)}
                className={cn(
                  mobileControlClass,
                  "max-w-full gap-0.5 text-center font-semibold transition focus-visible:outline-2 focus-visible:outline-espresso",
                  categoryOpen || activeCategory.id !== firstCategory.id ? "bg-espresso text-cream" : "text-espresso/70 hover:bg-espresso/5",
                )}
              >
                <span className="min-w-0 [overflow-wrap:anywhere] min-[480px]:whitespace-nowrap">{dropdownLabel}</span>
                <RiArrowDownSLine aria-hidden="true" className={cn("size-3 shrink-0 transition-transform", categoryOpen && "rotate-180")} />
              </button>
              {categoryOpen ? (
                <div id="mobile-menu-categories" className="absolute right-0 top-full z-10 mt-3 w-44 rounded-[1.25rem] border border-espresso/10 bg-white p-2 shadow-soft">
                  <span aria-hidden="true" className="absolute -top-1.5 right-5 size-3 rotate-45 rounded-[2px] border-l border-t border-espresso/10 bg-white" />
                  <ul className="relative">
                    {otherCategories.map((category) => (
                      <li key={category.id}>
                        <a
                          href={`#${category.id}`}
                          aria-current={activeCategory.id === category.id ? "location" : undefined}
                          onClick={() => setCategoryOpen(false)}
                          className={cn(
                            "block rounded-xl px-3 py-2 text-[14px] font-semibold transition focus-visible:outline-2 focus-visible:outline-espresso",
                            activeCategory.id === category.id ? "bg-cream text-espresso" : "text-espresso/80 hover:bg-cream",
                          )}
                        >
                          {category.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </nav>

          <nav
            aria-label={`Kategori ${activeGroup.label}`}
            className="no-scrollbar hidden min-w-0 flex-1 overflow-x-auto lg:block"
          >
            <ul className="flex w-max items-center gap-[7px]">
              {activeGroup.categories.map((category) => {
                const active = category.id === activeCategory.id;

                return (
                  <li key={category.id}>
                    <a
                      href={`#${category.id}`}
                      aria-current={active ? "location" : undefined}
                      className={cn(
                        "inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-[14px] font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso lg:text-[16px]",
                        active ? "bg-espresso text-cream" : "text-espresso/52 hover:bg-espresso/5 hover:text-espresso",
                      )}
                    >
                      {category.name}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* Scroll 1px under the tabs so fractional promo heights cannot expose a seam. */}
      {menuGroups.map((group) => (
        <div
          key={group.id}
          id={group.id}
          hidden={group.id !== activeGroup.id}
          className="scroll-mt-[calc(var(--menu-tabs-height)-1px)] bg-[#fffcf7] text-espresso"
        >
          <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14">
            <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-5 gap-y-2 border-b border-espresso/15 pb-5 sm:mb-11">
              <h2 className="font-display text-[24px] font-semibold leading-[1.1] tracking-[-0.03em] lg:text-[30px]">
                {group.label}
              </h2>
              {group.note ? (
                <p className="text-[14px] leading-6 text-espresso/70 lg:text-[16px]">{group.note}</p>
              ) : null}
            </div>
            <div className="space-y-10 sm:space-y-12">
              {group.categories.map((category) => (
                <MenuCategory key={category.id} category={category} />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
