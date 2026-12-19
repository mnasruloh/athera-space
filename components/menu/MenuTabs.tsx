"use client";

import { useEffect, useState } from "react";
import { Info } from "lucide-react";
import { menuGroups } from "@/data/menu";
import type { MenuGroupId } from "@/types";
import { cn } from "@/lib/format";
import { MenuCategory } from "@/components/menu/MenuCategory";

const allCategories = menuGroups.flatMap((group) =>
  group.categories.map((category) => ({ group, category })),
);

function scrollToHashTarget(hash: string, behavior: ScrollBehavior) {
  window.setTimeout(() => {
    document.getElementById(hash)?.scrollIntoView({ behavior, block: "start" });
  }, 80);
}

export function MenuTabs() {
  const [activeGroupId, setActiveGroupId] = useState<MenuGroupId>(
    menuGroups[0].id,
  );
  const [activeCategoryId, setActiveCategoryId] = useState(
    menuGroups[0].categories[0].id,
  );

  const activeGroup =
    menuGroups.find((group) => group.id === activeGroupId) ?? menuGroups[0];

  useEffect(() => {
    const applyHash = (behavior: ScrollBehavior) => {
      const hash = decodeURIComponent(window.location.hash.replace(/^#/, ""));
      if (!hash) return;

      const group = menuGroups.find((entry) => entry.id === hash);

      if (group) {
        setActiveGroupId(group.id);
        setActiveCategoryId(group.categories[0].id);
        scrollToHashTarget(hash, behavior);
        return;
      }

      const categoryEntry = allCategories.find(
        (entry) => entry.category.id === hash,
      );

      if (categoryEntry) {
        setActiveGroupId(categoryEntry.group.id);
        setActiveCategoryId(categoryEntry.category.id);
        scrollToHashTarget(hash, behavior);
      }
    };

    applyHash("auto");

    const onHashChange = () => {
      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      applyHash(prefersReduced ? "auto" : "smooth");
    };

    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const handleGroupChange = (groupId: MenuGroupId) => {
    const group = menuGroups.find((entry) => entry.id === groupId);
    if (!group) return;

    setActiveGroupId(group.id);
    setActiveCategoryId(group.categories[0].id);
    window.history.replaceState(null, "", `#${group.id}`);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    scrollToHashTarget(group.id, prefersReduced ? "auto" : "smooth");
  };

  return (
    <>
      <div className="sticky top-[4.6rem] z-40 border-y border-espresso/8 bg-cream/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-3 sm:gap-4 sm:px-8">
          <div
            role="group"
            aria-label="Pilih kategori menu utama"
            className="flex shrink-0 rounded-full border border-espresso/10 bg-cream-soft p-1 shadow-[0_10px_30px_-24px_rgba(43,22,10,0.55)]"
          >
            {menuGroups.map((group) => {
              const active = group.id === activeGroupId;

              return (
                <button
                  key={group.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleGroupChange(group.id)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-bold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel sm:px-5",
                    active
                      ? "bg-espresso text-cream-soft shadow-sm"
                      : "text-espresso/55 hover:text-espresso",
                  )}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          <span
            aria-hidden="true"
            className="hidden h-6 w-px shrink-0 bg-espresso/10 sm:block"
          />

          <nav
            aria-label={`Kategori menu ${activeGroup.label}`}
            className="no-scrollbar min-w-0 flex-1 overflow-x-auto"
          >
            <ul className="flex w-max items-center gap-1.5">
              {activeGroup.categories.map((category) => {
                const active = category.id === activeCategoryId;

                return (
                  <li key={category.id}>
                    <a
                      href={`#${category.id}`}
                      aria-current={active ? "location" : undefined}
                      onClick={() => setActiveCategoryId(category.id)}
                      className={cn(
                        "inline-flex whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel",
                        active
                          ? "bg-caramel/20 text-espresso"
                          : "text-espresso/52 hover:bg-espresso/5 hover:text-espresso",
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

      {menuGroups.map((group) => (
        <div
          key={group.id}
          id={group.id}
          hidden={group.id !== activeGroupId}
          className="scroll-mt-10 bg-cream"
        >
          <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-16 lg:py-20">
            <div className="grid gap-7 border-b border-espresso/10 pb-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end lg:gap-12">
              <div>
                <p className="flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-caramel-dark">
                  <span aria-hidden="true" className="h-px w-7 bg-caramel" />
                  {group.eyebrow}
                </p>
                <h2 className="mt-4 font-display text-5xl font-semibold leading-none tracking-[-0.04em] text-espresso sm:text-6xl">
                  {group.label}
                </h2>
              </div>

              <div>
                <p className="max-w-xl text-pretty text-base leading-7 text-espresso/68 sm:text-lg">
                  {group.description}
                </p>
                {group.priceNote ? (
                  <p className="mt-4 inline-flex items-start gap-2 rounded-2xl border border-caramel/25 bg-caramel/10 px-3.5 py-2.5 text-xs font-medium leading-5 text-espresso/72">
                    <Info
                      aria-hidden="true"
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-caramel-dark"
                    />
                    {group.priceNote}
                  </p>
                ) : null}
                <p className="mt-3 text-xs leading-5 text-espresso/45">
                  Harga dalam Rupiah dan dapat berubah sewaktu-waktu.
                </p>
              </div>
            </div>

            <div className="mt-10 space-y-14 sm:mt-12 lg:space-y-16">
              {group.categories.map((category, index) => (
                <MenuCategory
                  key={category.id}
                  category={category}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      ))}
    </>
  );
}
