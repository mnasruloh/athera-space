import type { ReactNode } from "react";
import { cn } from "@/lib/format";

type BadgeVariant = "soft" | "espresso" | "outlineLight";

type BadgeProps = {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
};

const variantStyles: Record<BadgeVariant, string> = {
  soft: "border-espresso bg-espresso text-cream",
  espresso: "border-espresso bg-espresso text-cream",
    outlineLight: "border-cream bg-cream text-espresso",
};

export function Badge({
  children,
  variant = "soft",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[14px] font-semibold uppercase tracking-[0.12em] leading-none lg:text-[16px]",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
