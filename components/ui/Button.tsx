import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/format";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "light"
  | "outlineLight";

type ButtonSize = "sm" | "md" | "lg";

type ButtonStyleOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-55";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-espresso text-cream shadow-[0_10px_22px_-12px_rgba(43,22,10,0.38)] hover:-translate-y-0.5 hover:bg-[color-mix(in_srgb,var(--color-espresso)_88%,var(--color-cream))]",
  secondary:
    "border border-espresso/15 bg-cream text-espresso shadow-[0_16px_35px_-18px_rgba(43,22,10,0.35)] hover:-translate-y-0.5 hover:bg-white",
  outline:
    "border border-espresso/25 bg-transparent text-espresso hover:-translate-y-0.5 hover:border-espresso/50 hover:bg-white",
  light:
    "bg-cream text-espresso shadow-[0_16px_35px_-18px_rgba(0,0,0,0.55)] hover:-translate-y-0.5 hover:bg-white",
  outlineLight:
    "border border-cream/35 bg-transparent text-cream hover:-translate-y-0.5 hover:border-cream/70 hover:bg-cream/10",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[14px] lg:text-[16px]",
  md: "px-5 py-2.5 text-[14px] lg:text-[16px]",
  lg: "px-6 py-3.5 text-[14px] lg:text-[16px]",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: ButtonStyleOptions = {}): string {
  return cn(baseStyles, variantStyles[variant], sizeStyles[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonStyles({ variant, size, className })}
      {...props}
    />
  );
}
