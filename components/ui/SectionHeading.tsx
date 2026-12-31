import type { ReactNode } from "react";
import { cn } from "@/lib/format";

type SectionHeadingProps = {
  eyebrow?: string;
  eyebrowIcon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  descriptionSize?: "default" | "small";
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  description,
  descriptionSize = "default",
  align = "left",
  tone = "dark",
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const isLight = tone === "light";
  const hasEyebrow = Boolean(eyebrow);

  return (
    <div
      className={cn(
        "max-w-2xl",
        isCenter && "mx-auto text-center",
        hasEyebrow && "lg:max-w-none",
        className,
      )}
    >
      <div
        className={cn(
          hasEyebrow && "lg:flex lg:items-start lg:gap-6",
        )}
      >
        {eyebrow ? (
          <div
            className={cn(
              "mb-4 flex shrink-0",
              isCenter && "justify-center",
              hasEyebrow && "lg:mb-0 lg:mt-1",
            )}
          >
            <span
              className={cn(
                "inline-flex items-center gap-1.5 py-1 text-[14px] font-bold leading-none tracking-[-0.01em] lg:text-[16px]",
                isLight ? "text-cream" : "text-espresso",
              )}
            >
              {eyebrowIcon}
              {eyebrow}
            </span>
          </div>
        ) : null}
        <h2
          className={cn(
            "text-balance font-display text-[24px] font-semibold leading-[1.1] tracking-[-0.03em] lg:text-[30px]",
            hasEyebrow && "lg:min-w-0 lg:flex-1",
            isLight ? "text-cream" : "text-espresso",
            titleClassName,
          )}
        >
          {title}
        </h2>
      </div>
      {description ? (
        <p
          className={cn(
            "mt-5 text-pretty",
            descriptionSize === "small"
              ? "text-[14px] leading-6 lg:text-[16px] lg:leading-7"
              : "text-[16px] leading-7 lg:text-[18px] lg:leading-8",
            isLight ? "text-cream/70" : "text-espresso/70",
            descriptionClassName,
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
