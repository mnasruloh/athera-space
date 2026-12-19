import type { ReactNode } from "react";
import { cn } from "@/lib/format";

type BadgeVariant = "soft" | "maroon" | "cream" | "outlineLight";

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

const variantStyles: Record<BadgeVariant, string> = {
  soft: "border-caramel/25 bg-caramel/15 text-espresso",
  maroon: "border-maroon/20 bg-maroon text-cream-soft",
  cream: "border-espresso/10 bg-cream-soft text-espresso",
  outlineLight: "border-cream-soft/30 bg-cream-soft/5 text-cream-soft",
};

export function Badge({
  children,
  variant = "soft",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em]",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
