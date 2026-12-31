import type { MenuCategory as MenuCategoryType } from "@/types";
import { MenuItem } from "@/components/menu/MenuItem";

export function MenuCategory({ category }: { category: MenuCategoryType }) {
  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className="scroll-mt-[var(--menu-tabs-height)]"
    >
      <h3
        id={`${category.id}-title`}
        className="border-b border-espresso/20 pb-3 font-display text-[18px] font-semibold leading-tight tracking-[-0.02em] lg:text-[20px]"
      >
        {category.name}
      </h3>
      <ul className="grid gap-x-10 md:grid-cols-2 lg:gap-x-14">
        {category.items.map((item) => (
          <MenuItem key={item.id} item={item} />
        ))}
      </ul>
    </section>
  );
}
