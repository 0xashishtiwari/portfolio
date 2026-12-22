"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Cat } from "lucide-react";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/* Shared enabled-state store (useSyncExternalStore + localStorage)    */
/* ------------------------------------------------------------------ */

const STORAGE_KEY = "cat-companion";

let enabledCache: boolean | null = null;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function getEnabled(): boolean {
  if (enabledCache === null) {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      enabledCache = stored === null ? true : stored === "1";
    } catch {
      enabledCache = true;
    }
  }
  return enabledCache;
}

function getServerEnabled() {
  return true;
}

export function useCatEnabled() {
  return useSyncExternalStore(subscribe, getEnabled, getServerEnabled);
}

export function toggleCat() {
  enabledCache = !getEnabled();
  try {
    window.localStorage.setItem(STORAGE_KEY, enabledCache ? "1" : "0");
  } catch {
    /* storage unavailable: keep in-memory state only */
  }
  emit();
}

/** Small navbar toggle for the companion. Hidden on touch devices / reduced motion. */
export function CatToggle() {
  const enabled = useCatEnabled();

  return (
    <button
      type="button"
      onClick={toggleCat}
      aria-pressed={enabled}
      aria-label={enabled ? "Hide cat companion" : "Show cat companion"}
      title="Cat companion"
      className={cn(
        "inline-flex size-10 cursor-pointer items-center justify-center rounded-xl border border-black/5 bg-white/90 text-neutral-700 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-[background-color,transform,color] hover:bg-white hover:text-foreground active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-white/10 dark:bg-neutral-800/80 dark:text-neutral-200 dark:hover:bg-neutral-700/80 dark:hover:text-white motion-reduce:transition-none",
        "[@media(pointer:coarse)]:hidden",
        "[@media(prefers-reduced-motion:reduce)]:hidden"
      )}
    >
      <Cat className="size-[18px]" aria-hidden />
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* Original Oneko.js loader                                            */
/*                                                                     */
/* Loads the upstream script from /oneko/oneko.js (pinned copy in      */
/* public/oneko/, commit d41f4e5, with one local patch: the cat walks  */
/* the bottom viewport edge instead of sitting over page content)      */
/* exactly once per enable. The                                        */
/* sprite GIF itself is recolored ginger (same frames/transparency)    */
/* so the cat reads as a warm orange cat instead of blank white.       */
/* The script is a classic script, so document.currentScript is the   */
/* injected element during execution and it reads the sprite URL from */
/* data-cat. Removing #oneko makes the original script clear its own  */
/* interval and listeners, which is how disabling cleans up.          */
/* ------------------------------------------------------------------ */

export default function OnekoCat() {
  const enabled = useCatEnabled();

  useEffect(() => {
    if (!enabled) return;
    // Touch-only devices and reduced-motion users never load the script.
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Never create a duplicate cat.
    if (document.getElementById("oneko")) return;

    const script = document.createElement("script");
    script.src = "/oneko/oneko.js";
    script.dataset.cat = "/oneko/oneko.gif";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
      document.getElementById("oneko")?.remove();
    };
  }, [enabled]);

  return null;
}
