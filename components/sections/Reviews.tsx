import Image from "next/image";
import { RiArrowRightUpLine, RiPushpinLine } from "@remixicon/react";
import { reviews } from "@/data/reviews";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/format";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Reviews() {
  return (
    <section
      className="paper-grain relative overflow-hidden bg-cream py-[70px] text-espresso sm:py-[86px] lg:py-[92px]"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Review"
          eyebrowIcon={<RiPushpinLine className="h-3.5 w-3.5 lg:h-4 lg:w-4" />}
          title="Ini kata mereka tentang Athera"
          description={
            <>
              Mau berbagi ulasan? Yuk, tulis ulasanmu di{" "}
              <a
                href={siteConfig.maps.searchUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 font-semibold text-espresso underline decoration-espresso/30 decoration-1 underline-offset-4 transition hover:decoration-espresso focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-espresso focus-visible:ring-offset-4 focus-visible:ring-offset-cream rounded-sm"
              >
                Google Maps
                <RiArrowRightUpLine
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </>
          }
          className="max-w-none"
        />

        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-2 lg:gap-5">
          {reviews.map((review, index) => {
            const isWide = index === reviews.length - 1;

            return (
              <Reveal
                key={review.name}
                className={cn("h-full", isWide && "lg:col-span-2")}
              >
                <figure
                  className={cn(
                    "flex h-full flex-col rounded-[2rem] border border-espresso/10 bg-white p-6 shadow-[0_22px_55px_-42px_rgba(43,22,10,0.45)] sm:p-8 lg:p-9",
                    isWide &&
                      "lg:flex-row lg:items-center lg:justify-between lg:gap-10 lg:p-10",
                  )}
                >
                  <blockquote
                    className={cn(
                      "text-pretty text-[16px] leading-7 text-espresso/80 lg:text-[18px] lg:leading-8",
                      !isWide && "max-w-5xl",
                    )}
                  >
                    {review.quote}
                  </blockquote>

                  <figcaption
                    className={cn(
                      "mt-6 flex items-center gap-3",
                      isWide
                        ? "lg:mt-0 lg:shrink-0"
                        : "lg:mt-auto lg:pt-6",
                    )}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-espresso/20">
                      <Image
                        src={review.avatar}
                        alt=""
                        width={32}
                        height={32}
                        className="h-8 w-8 object-contain"
                      />
                    </span>
                    <span className="text-[14px] font-semibold leading-5 text-espresso lg:text-[16px] lg:leading-6">
                      {review.name}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
