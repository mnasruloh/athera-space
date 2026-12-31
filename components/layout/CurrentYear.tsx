"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

function getClientYear() {
  return new Date().getFullYear();
}

function getServerYear() {
  return null;
}

export function CurrentYear() {
  const year = useSyncExternalStore<number | null>(
    subscribe,
    getClientYear,
    getServerYear,
  );

  return <>{year ?? ""}</>;
}
