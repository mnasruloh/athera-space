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
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em] transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-55";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-maroon text-cream-soft shadow-[0_16px_35px_-16px_rgba(107,45,43,0.75)] hover:-translate-y-0.5 hover:bg-maroon-dark",
  secondary:
    "bg-espresso text-cream-soft shadow-[0_16px_35px_-18px_rgba(43,22,10,0.8)] hover:-translate-y-0.5 hover:bg-espresso-light",
  outline:
    "border border-espresso/25 bg-cream-soft/40 text-espresso hover:-translate-y-0.5 hover:border-espresso/45 hover:bg-cream-soft",
  light:
    "bg-cream-soft text-espresso shadow-[0_16px_35px_-18px_rgba(0,0,0,0.55)] hover:-translate-y-0.5 hover:bg-white",
  outlineLight:
    "border border-cream-soft/35 bg-transparent text-cream-soft hover:-translate-y-0.5 hover:border-cream-soft/70 hover:bg-cream-soft/10",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-base",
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
