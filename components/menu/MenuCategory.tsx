import type { MenuCategory as MenuCategoryType } from "@/types";
import { cn } from "@/lib/format";
import { MenuItem } from "@/components/menu/MenuItem";

type MenuCategoryProps = {
  category: MenuCategoryType;
  index: number;
};

export function MenuCategory({ category, index }: MenuCategoryProps) {
  const photoItems = category.items.filter((item) => Boolean(item.image));
  const listItems = category.items.filter((item) => !item.image);

  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className="scroll-mt-10"
    >
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-espresso/12 pb-4">
        <div className="flex items-baseline gap-3">
          <span className="font-display text-sm font-semibold tracking-[0.06em] text-caramel-dark">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3
            id={`${category.id}-title`}
            className="font-display text-[1.9rem] font-semibold leading-none tracking-[-0.025em] text-espresso sm:text-[2.15rem]"
          >
            {category.name}
          </h3>
        </div>
        <span className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-espresso/42">
          {category.items.length} menu
        </span>
      </header>

      {photoItems.length > 0 ? (
        <div
          className={cn(
            "mt-6 grid gap-4",
            photoItems.length === 1 ? "max-w-2xl sm:grid-cols-1" : "sm:grid-cols-2",
          )}
        >
          {photoItems.map((item) => (
            <MenuItem key={item.id} item={item} variant="card" />
          ))}
        </div>
      ) : null}

      {listItems.length > 0 ? (
        <ul
          className={cn(
            "grid gap-x-10 md:grid-cols-2",
            photoItems.length > 0 ? "mt-4 sm:mt-6" : "mt-2",
          )}
        >
          {listItems.map((item) => (
            <MenuItem key={item.id} item={item} variant="row" />
          ))}
        </ul>
      ) : null}
    </section>
  );
}
