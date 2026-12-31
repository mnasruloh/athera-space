import Image from "next/image";
import { Fragment } from "react";
import { RiArrowRightLine, RiCalendarEventLine } from "@remixicon/react";
import { buttonStyles } from "@/components/ui/Button";

function RevealLetters({ text }: { text: string }) {
  const words = text.split(" ");

  return (
    <p className="mt-2 text-balance font-display text-[16px] font-semibold leading-snug text-espresso lg:mt-3 lg:text-[18px]">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => {
          const startIndex =
            words.slice(0, wordIndex).join(" ").length +
            (wordIndex > 0 ? 1 : 0);

          return (
            <Fragment key={wordIndex}>
              {wordIndex > 0 ? " " : null}
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((character, characterIndex) => (
                  <span
                    key={characterIndex}
                    className="letter-reveal inline-block"
                    style={{
                      animationDelay: `${(startIndex + characterIndex) * 24}ms`,
                    }}
                  >
                    {character}
                  </span>
                ))}
              </span>
            </Fragment>
          );
        })}
      </span>
    </p>
  );
}

export function Hero({ title, tagline }: { title: string; tagline: string }) {
  const brandStart = title.indexOf("Athera Space");
  return (
    <section
      id="beranda"
      className="paper-grain relative flex min-h-[min(25rem,calc(100svh-var(--navbar-height)))] flex-col overflow-hidden bg-cream lg:min-h-[calc(100svh-var(--navbar-height))] lg:justify-center"
    >

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-6 text-center sm:px-8 lg:flex-none lg:pb-0 lg:pt-8">
        <h1 className="text-balance font-display text-[24px] font-semibold leading-tight tracking-[-0.03em] text-espresso lg:text-[30px]">
          {brandStart === -1 ? title : <>{title.slice(0, brandStart)}<span className="text-espresso/60">{title.slice(brandStart)}</span></>}
        </h1>

        <RevealLetters text={tagline} />

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:mt-6">
          <a
            href="#suasana"
            className={buttonStyles({
              variant: "primary",
              size: "sm",
              className: "whitespace-nowrap max-sm:px-2.5 max-sm:gap-1.5",
            })}
          >
            Lihat Ruangan
            <RiArrowRightLine className="h-4 w-4" />
          </a>
          <a
            href="#reservasi"
            className={buttonStyles({
              variant: "outline",
              size: "sm",
              className: "whitespace-nowrap max-sm:px-2.5 max-sm:gap-1.5",
            })}
          >
            <RiCalendarEventLine className="h-4 w-4" />
            Reservasi Tempat
          </a>
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-6 sm:px-8 lg:mt-6 lg:pb-8">
        <Image
          src="/images/rooms/outview.webp"
          alt="Tampak depan Athera Space di Purwokerto."
          width={1384}
          height={482}
          priority
          sizes="(width < 640px) calc(100vw - 2.5rem), (width < 1088px) calc(100vw - 4rem), 1024px"
          className="mx-auto block h-auto w-full max-w-5xl opacity-95 lg:opacity-90"
        />
      </div>
    </section>
  );
}
