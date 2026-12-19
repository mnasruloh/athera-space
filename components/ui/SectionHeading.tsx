import type { ReactNode } from "react";
import { cn } from "@/lib/format";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isLight = tone === "light";

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCenter && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            "mb-4 flex items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.22em]",
            isCenter && "justify-center",
            isLight ? "text-caramel" : "text-caramel-dark",
          )}
        >
          <span
            aria-hidden="true"
            className={cn(
              "h-px w-7",
              isLight ? "bg-caramel/70" : "bg-caramel",
            )}
          />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "text-balance font-display text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl",
          isLight ? "text-cream-soft" : "text-espresso",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-pretty text-base leading-7 sm:text-lg",
            isLight ? "text-cream-soft/72" : "text-espresso/70",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
