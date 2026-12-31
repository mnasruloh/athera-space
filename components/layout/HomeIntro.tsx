"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore, type CSSProperties } from "react";

const logoDuration = 1000;
const progressDuration = 3000;
const introDuration = logoDuration + progressDuration;
const introTiming = {
  "--intro-logo-duration": `${logoDuration}ms`,
  "--intro-progress-duration": `${progressDuration}ms`,
} as CSSProperties;
const subscribe = () => () => {};
const getServerSnapshot = () => false;

function shouldShowIntro() {
  // The navigation entry keeps the original document URL after Next.js changes routes.
  const [navigation] = window.performance.getEntriesByType("navigation");
  const initialPath = navigation ? new URL(navigation.name).pathname : window.location.pathname;

  return initialPath === "/" && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function HomeIntro() {
  const introRef = useRef<HTMLDialogElement>(null);
  const showIntro = useSyncExternalStore(subscribe, shouldShowIntro, getServerSnapshot);

  useEffect(() => {
    const intro = introRef.current;
    if (!showIntro || !intro) return;

    intro.showModal();
    const timer = window.setTimeout(() => intro.close(), introDuration);

    return () => {
      window.clearTimeout(timer);
      intro.close();
    };
  }, [showIntro]);

  if (!showIntro) return null;

  return (
    <dialog ref={introRef} aria-label="Pembuka Athera Space" className="home-intro" style={introTiming}>
      <div className="paper-grain grid h-full place-items-center">
        <div className="relative w-52 pb-6 sm:w-64 lg:pb-0" aria-hidden="true">
          <Image
            src="/images/brand/logo-athera.png"
            alt=""
            width={1400}
            height={465}
            sizes="(min-width: 640px) 256px, 208px"
            loading="eager"
            className="home-intro-wordmark block h-auto w-full"
          />
          <Image
            src="/images/brand/logo-athera.png"
            alt=""
            width={1400}
            height={465}
            sizes="(min-width: 640px) 256px, 208px"
            loading="eager"
            className="home-intro-credit absolute inset-0 h-auto w-full"
          />
          <div className="home-intro-track absolute inset-x-0 bottom-0 mx-auto h-0.5 w-20 overflow-hidden rounded-full bg-espresso/15 lg:-bottom-6">
            <div className="home-intro-line h-full w-full origin-left rounded-full bg-espresso" />
          </div>
        </div>
      </div>
    </dialog>
  );
}
