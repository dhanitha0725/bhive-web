"use client";

import { useSyncExternalStore } from "react";

// Preview applies to this document only. A fresh load without the query resets it.
export const motionPreview =
  process.env.NODE_ENV === "development" &&
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("motion") === "preview";

export function motionPreference() {
  return window.matchMedia(motionPreview ? "not all" : "(prefers-reduced-motion: reduce)");
}

function subscribe(onChange: () => void) {
  const preference = motionPreference();
  preference.addEventListener("change", onChange);
  return () => preference.removeEventListener("change", onChange);
}

export function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => motionPreference().matches,
    () => false,
  );
}
