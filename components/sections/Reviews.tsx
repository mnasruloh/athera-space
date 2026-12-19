import { ArrowUpRight, Quote, Star } from "lucide-react";
import { reviews } from "@/data/reviews";
import { siteConfig } from "@/data/site";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Reviews() {
  const hasRating =
    typeof siteConfig.googleRating === "number" &&
    typeof siteConfig.googleReviewCount === "number";

  return (
    <section id="ulasan" className="relative overflow-hidden bg-cream py-20 sm:py-24 lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full bg-caramel/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Kata Mereka"
            title="Sudah mampir? Ini kata mereka."
            description="Tiga cerita pilihan dari pengunjung yang sudah merasakan suasana Athera Space."
          />

          <div className="flex flex-col gap-4 rounded-[1.75rem] border border-espresso/8 bg-cream-soft p-5 shadow-[0_20px_50px_-38px_rgba(43,22,10,0.55)] sm:flex-row sm:items-center sm:gap-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-caramel/16 text-caramel-dark">
              <Star className="h-5 w-5 fill-current" />
            </span>
            <div>
              {hasRating ? (
                <p className="flex flex-wrap items-baseline gap-x-2 text-espresso">
                  <span className="font-display text-3xl font-semibold leading-none">
                    {siteConfig.googleRating!.toFixed(1)}
                  </span>
                  <span className="text-sm font-semibold text-espresso/60">
                    / 5 · {siteConfig.googleReviewCount} ulasan Google Maps
                  </span>
                </p>
              ) : (
                <p className="font-display text-xl font-semibold text-espresso">
                  Ulasan asli dari Google Maps
                </p>
              )}
              <p className="mt-1 text-xs leading-5 text-espresso/50">
                {hasRating && siteConfig.googleRatingUpdatedAt
                  ? `Diperbarui ${siteConfig.googleRatingUpdatedAt}`
                  : "Cerita jujur dari pengunjung yang sudah datang."}
              </p>
            </div>
            <a
              href={siteConfig.maps.searchUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-maroon transition hover:gap-2.5"
            >
              Tulis ulasan
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {reviews.map((review, index) => {
            const isDark = index === 1;

            return (
              <Reveal key={review.name} className="h-full">
                <figure
                  className={`flex h-full flex-col rounded-[2rem] border p-6 shadow-[0_22px_55px_-40px_rgba(43,22,10,0.6)] sm:p-8 ${
                    isDark
                      ? "paper-grain paper-grain-dark border-transparent bg-maroon text-cream-soft"
                      : "border-espresso/8 bg-cream-soft text-espresso"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <Quote
                      aria-hidden="true"
                      className={`h-8 w-8 ${isDark ? "text-caramel" : "text-caramel"}`}
                    />
                    <Badge
                      variant={isDark ? "outlineLight" : "soft"}
                      className="normal-case tracking-[0.06em]"
                    >
                      {review.source}
                    </Badge>
                  </div>
                  <blockquote
                    className={`text-pretty mt-6 flex-1 text-[0.98rem] leading-7 ${
                      isDark ? "text-cream-soft/84" : "text-espresso/78"
                    }`}
                  >
                    “{review.quote}”
                  </blockquote>
                  <figcaption
                    className={`mt-7 flex items-center gap-3 border-t pt-5 ${
                      isDark ? "border-cream-soft/15" : "border-espresso/8"
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-base font-semibold ${
                        isDark
                          ? "bg-cream-soft/12 text-cream-soft"
                          : "bg-caramel/16 text-maroon"
                      }`}
                    >
                      {review.name.charAt(0)}
                    </span>
                    <span>
                      <span className="block text-sm font-bold">{review.name}</span>
                      <span
                        className={`block text-xs ${
                          isDark ? "text-cream-soft/55" : "text-espresso/48"
                        }`}
                      >
                        Pengunjung Athera Space
                      </span>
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
