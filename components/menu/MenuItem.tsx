import type { MenuItem as MenuItemType } from "@/types";
import { formatMenuPrice, formatRupiah } from "@/lib/format";

function Price({ item }: { item: MenuItemType }) {
  const classes = "shrink-0 whitespace-nowrap text-right font-display text-[18px] font-semibold tabular-nums lg:text-[20px]";

  if (!item.prices) {
    return <p className={classes}>{formatMenuPrice(item.price)}</p>;
  }

  const { M, L } = item.prices;

  return (
    <dl className={classes}>
      {([["M", M], ["L", L]] as const).map(([size, amount]) => (
        <div key={size} className="flex items-baseline justify-end gap-1.5">
          <dt className="font-sans text-[14px] font-semibold text-espresso/70 lg:text-[16px]">{size}</dt>
          <dd>{formatRupiah(amount)}</dd>
        </div>
      ))}
    </dl>
  );
}

export function MenuItem({ item }: { item: MenuItemType }) {
  return (
    <li className="flex min-h-[5rem] min-w-0 items-center gap-2.5 border-b border-espresso/10 py-3 sm:gap-4">
      <div className="min-w-0 flex-1">
        <h4 className="font-display text-[18px] font-semibold leading-snug text-espresso lg:text-[20px]">{item.name}</h4>
        {item.available === false && <p className="text-[14px] font-semibold text-espresso/75 lg:text-[16px]">Habis</p>}
        {item.description && (
          <p className="mt-1 wrap-break-word text-[14px] leading-5 text-espresso/70 lg:text-[16px] lg:leading-6">
            {item.description}
          </p>
        )}
      </div>
      <Price item={item} />
    </li>
  );
}
