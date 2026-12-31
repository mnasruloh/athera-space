"use client";

import Image from "next/image";
import { RiPauseMiniFill, RiPlayMiniFill } from "@remixicon/react";
import { useEffect, useRef, useState } from "react";
import atheraIcon from "@/app/icon.png";
import { cn } from "@/lib/format";
import type { PromoPost } from "@/lib/content-schema";

function promoScrollBehavior() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

function scrollToPost(track: HTMLDivElement, index: number) {
  const card = track.children[index];
  if (!card) return;
  track.scrollTo({
    left: track.scrollLeft + card.getBoundingClientRect().left - track.getBoundingClientRect().left,
    behavior: promoScrollBehavior(),
  });
}

function AutoplayButton({ autoplay, onToggle, controls }: { autoplay: boolean; onToggle: () => void; controls: string }) {
  return (
    <button
      type="button"
      data-promo-playback
      aria-label={autoplay ? "Jeda carousel promo" : "Putar carousel promo otomatis"}
      aria-controls={controls}
      onClick={onToggle}
      className="grid size-6 place-items-center self-center rounded-full text-cream focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cream"
    >
      {autoplay ? <RiPauseMiniFill aria-hidden="true" className="size-4" /> : <RiPlayMiniFill aria-hidden="true" className="size-4" />}
    </button>
  );
}

function PromoCard({ post, autoplay, onToggle }: { post: PromoPost; autoplay: boolean; onToggle?: () => void }) {
  const { slides } = post;
  const trackId = `promo-slides-${post.id}`;
  const viewport = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function goToSlide(index: number) {
    const track = viewport.current;
    if (!track) return;

    track.scrollTo({
      left: track.clientWidth * Math.min(Math.max(index, 0), slides.length - 1),
      behavior: promoScrollBehavior(),
    });
  }

  return (
    <article className="w-full min-w-0 shrink-0 snap-start overflow-hidden rounded-2xl bg-white text-espresso">
      <header className="flex items-center gap-2 px-3 py-2 lg:py-1.5">
        <Image src={atheraIcon} alt="" width={26} height={26} className="size-[26px] rounded-full" />
        <p className="text-[14px] font-bold">Athera Space</p>
      </header>

      <div className="relative bg-cream">
        <ul
          ref={viewport}
          id={trackId}
          data-promo-slides
          aria-label="Poster promo Athera Space"
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain bg-cream focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-espresso"
          onScroll={(event) => {
            const { clientWidth, scrollLeft } = event.currentTarget;
            if (clientWidth) {
              setActiveIndex(Math.min(slides.length - 1, Math.max(0, Math.round(scrollLeft / clientWidth))));
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              goToSlide(activeIndex + (event.key === "ArrowRight" ? 1 : -1));
            }
          }}
          tabIndex={0}
        >
          {slides.map((slide, index) => (
            <li key={`${slide.image}-${index}`} className="w-full shrink-0 snap-start">
              <Image
                src={slide.image}
                alt={slide.alt || `${post.title} · Foto ${index + 1}`}
                width={1080}
                height={1350}
                unoptimized={slide.image.startsWith("/media/")}
                sizes="(min-width: 1024px) 280px, (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
                className="block aspect-[4/5] h-auto w-full object-contain"
                draggable={false}
              />
            </li>
          ))}
        </ul>

        {slides.length > 1 && <div
          className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center rounded-full bg-espresso/85 px-1.5"
          role="group"
          aria-label="Pilih poster promo"
        >
          {slides.map((slide, index) => (
            <button
              key={`${slide.image}-${index}`}
              type="button"
              aria-label={slide.title || `Foto ${index + 1}`}
              aria-current={activeIndex === index ? "true" : undefined}
              aria-controls={trackId}
              onClick={() => goToSlide(index)}
              className="grid h-6 w-4 place-items-center rounded-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cream"
            >
              <span aria-hidden="true" className={cn("size-1.5 rounded-full", activeIndex === index ? "bg-cream" : "bg-cream/45")} />
            </button>
          ))}
          {onToggle && <AutoplayButton autoplay={autoplay} onToggle={onToggle} controls={trackId} />}
        </div>}
      </div>

      <div className="px-2 py-2.5 text-[14px] leading-5 lg:px-1.5 lg:py-1.5">
        <p className="truncate tracking-[-0.02em]" title={post.caption}>{post.caption}</p>
        <p className="mt-0.5 text-espresso/65">{post.date}</p>
      </div>
    </article>
  );
}

export function MenuPromo({ posts }: { posts: PromoPost[] }) {
  const carousel = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pointerInside = useRef(false);
  const [selectedPost, setSelectedPost] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const upcomingCards = Array.from({ length: Math.max(0, 2 - posts.length) }, (_, index) => ({
    id: `upcoming-${index}`,
    label: "Segera Hadir",
  }));
  const cards = [...posts.map(({ id, title }) => ({ id, label: title })), ...upcomingCards];
  const activePost = Math.min(selectedPost, cards.length - 1);

  useEffect(() => {
    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setAutoplay(!motionPreference.matches);
    syncPreference();
    motionPreference.addEventListener("change", syncPreference);
    return () => motionPreference.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    const wrapper = carousel.current;
    const track = trackRef.current;
    const post = posts[activePost];
    if (!autoplay || !wrapper || !track || !post || (posts.length === 1 && post.slides.length < 2)) return;

    let inView = false;
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.35;
    }, { threshold: 0.35 });
    observer.observe(track);

    const timer = window.setInterval(() => {
      const focused = document.activeElement;
      const keyboardUsingCarousel = wrapper.contains(focused) && !focused?.hasAttribute("data-promo-playback");
      if (!inView || document.hidden || pointerInside.current || keyboardUsingCarousel) return;

      const slides = track.children[activePost]?.querySelector<HTMLUListElement>("[data-promo-slides]");
      if (!slides?.clientWidth) return;

      const nextSlide = Math.round(slides.scrollLeft / slides.clientWidth) + 1;
      if (nextSlide < post.slides.length) {
        slides.scrollTo({ left: slides.clientWidth * nextSlide, behavior: promoScrollBehavior() });
        return;
      }

      const nextPost = (activePost + 1) % posts.length;
      track.children[nextPost]?.querySelector("[data-promo-slides]")?.scrollTo({ left: 0, behavior: "instant" });
      if (nextPost !== activePost) {
        setSelectedPost(nextPost);
        scrollToPost(track, nextPost);
      }
    }, 3000);

    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [activePost, autoplay, posts]);

  const toggleAutoplay = () => setAutoplay((playing) => !playing);

  return (
    <div ref={carousel} className="w-full min-w-0 lg:max-w-[35.75rem] lg:justify-self-end">
      <div
        ref={trackRef}
        id="promo-posts"
        className={cn(
          "no-scrollbar flex w-full min-w-0 snap-x snap-mandatory gap-3 overflow-x-auto lg:grid",
          posts.length > 1 ? "lg:auto-cols-[calc((100%-0.75rem)/2)] lg:grid-flow-col" : "lg:grid-cols-2",
        )}
        onPointerEnter={(event) => { pointerInside.current = event.pointerType === "mouse"; }}
        onPointerLeave={() => { pointerInside.current = false; }}
        onScrollEnd={(event) => {
          if (event.target !== event.currentTarget) return;
          const track = event.currentTarget;
          const bounds = track.getBoundingClientRect();
          const selected = track.children[activePost]?.getBoundingClientRect();
          if (selected && selected.left >= bounds.left - 1 && selected.right <= bounds.right + 1) return;

          const first = track.children[0]?.getBoundingClientRect();
          const second = track.children[1]?.getBoundingClientRect();
          if (first && second && second.left > first.left) {
            setSelectedPost(Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / (second.left - first.left)))));
          }
        }}
      >
        {posts.map((post) => (
          <PromoCard key={post.id} post={post} autoplay={autoplay} onToggle={posts.length === 1 ? toggleAutoplay : undefined} />
        ))}
        {upcomingCards.map(({ id, label }, index) => (
          <div
            key={id}
            className={cn(
              "w-full min-w-0 shrink-0 snap-start place-items-center rounded-2xl bg-white px-2 text-center font-display text-[18px] font-semibold text-espresso lg:text-[20px]",
              index === 0 ? "grid" : "hidden lg:grid",
              !posts.length && "min-h-44 lg:min-h-64",
            )}
          >
            {label}
          </div>
        ))}
      </div>
      {!!posts.length && <div role="group" aria-label="Kontrol carousel promo" className={cn("mt-1 flex flex-wrap justify-center", posts.length <= 2 && "lg:hidden")}>
        {cards.map(({ id, label }, index) => {
          const selected = activePost === index;

          return (
            <button
              key={id}
              type="button"
              aria-controls="promo-posts"
              aria-label={label}
              aria-current={selected ? "true" : undefined}
              onClick={() => {
                if (!trackRef.current) return;
                setSelectedPost(index);
                scrollToPost(trackRef.current, index);
              }}
              className="grid h-8 w-9 place-items-center rounded-md focus-visible:outline-2 focus-visible:outline-cream"
            >
              <span
                aria-hidden="true"
                className={cn(
                  "h-1 rounded-full transition-[width,background-color] duration-300 ease-out motion-reduce:transition-none",
                  selected ? "w-7 bg-cream" : "w-3 bg-cream/45",
                )}
              />
            </button>
          );
        })}
        {posts.length > 1 && <AutoplayButton autoplay={autoplay} onToggle={toggleAutoplay} controls="promo-posts" />}
      </div>}
    </div>
  );
}
