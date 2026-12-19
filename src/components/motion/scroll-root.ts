"use client";

type Listener = () => void;

// The element that currently owns page scrolling. `null` means the window
// (normal document scroll). Bend's inner scroll container registers itself here
// while it is active so Lenis can bind to the right scroller.
let activeRoot: HTMLElement | null = null;
const listeners = new Set<Listener>();

export function setActiveScrollRoot(root: HTMLElement | null) {
  if (activeRoot === root) return;
  activeRoot = root;
  for (const listener of listeners) listener();
}

export function subscribeScrollRoot(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getActiveScrollRoot() {
  return activeRoot;
}
