"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function getClientYear() {
  return new Date().getFullYear();
}

export function CurrentYear({ fallback }: { fallback: number }) {
  const year = useSyncExternalStore(
    subscribe,
    getClientYear,
    () => fallback,
  );

  return <>{year}</>;
}
