"use client";

import { useSyncExternalStore } from "react";

// Wanted level shared by the sponsors helicopter, the 404 street and the event map.
// Kept in sessionStorage so a chase does not follow the player forever; one star
// cools off every 12 seconds of no taps.

const KEY = "hn8:wanted:v1";
const DECAY_MS = 12_000;
const EVENT = "hn8:wanted";

type Stored = { stars: number; at: number };

let cache = 0;
let loaded = false;

function readStorage(): Stored {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) return { stars: 0, at: 0 };
    const value = JSON.parse(raw) as Partial<Stored>;
    return {
      stars: typeof value.stars === "number" ? Math.min(5, Math.max(0, value.stars)) : 0,
      at: typeof value.at === "number" ? value.at : 0,
    };
  } catch {
    return { stars: 0, at: 0 };
  }
}

/** Current level after applying idle decay. Writes the cooled value back. */
function read(): number {
  const stored = readStorage();
  if (!stored.stars) return 0;
  const cooled = Math.max(0, stored.stars - Math.floor((Date.now() - stored.at) / DECAY_MS));
  if (cooled !== stored.stars) persist(cooled);
  return cooled;
}

function persist(stars: number) {
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify({ stars, at: Date.now() }));
  } catch {
    // Private mode: the in-memory store still works for this visit.
  }
}

function current(): number {
  if (typeof window === "undefined") return 0;
  if (!loaded) {
    cache = read();
    loaded = true;
  }
  return cache;
}

function notify() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  // Seed from storage and keep the level fresh as it cools down.
  cache = read();
  loaded = true;
  const timer = window.setInterval(() => {
    const next = read();
    if (next !== cache) {
      cache = next;
      onChange();
    }
  }, 1000);
  const onLocal = () => {
    cache = read();
    onChange();
  };
  const onStorage = (event: StorageEvent) => {
    if (event.key !== null && event.key !== KEY) return;
    cache = read();
    onChange();
  };
  window.addEventListener(EVENT, onLocal);
  window.addEventListener("storage", onStorage);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener(EVENT, onLocal);
    window.removeEventListener("storage", onStorage);
  };
}

export function getStars(): number {
  return current();
}

export function addStar(): number {
  const next = Math.min(5, current() + 1);
  cache = next;
  loaded = true;
  persist(next);
  notify();
  return next;
}

/** Jump the meter to a specific level (the helicopter crash goes straight to five). */
export function setWanted(stars: number) {
  const next = Math.min(5, Math.max(0, Math.round(stars)));
  cache = next;
  loaded = true;
  persist(next);
  notify();
}

export function resetStars() {
  cache = 0;
  loaded = true;
  persist(0);
  notify();
}

export function useWantedStars(): number {
  return useSyncExternalStore(subscribe, current, () => 0);
}
