"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

export function ModeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className={cn(
        "relative inline-flex size-10 cursor-pointer items-center justify-center rounded-xl border border-black/5 bg-white/90 text-neutral-700 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-[background-color,transform,color] hover:bg-white hover:text-foreground active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-white/10 dark:bg-neutral-800/80 dark:text-neutral-200 dark:hover:bg-neutral-700/80 dark:hover:text-white motion-reduce:transition-none",
        className
      )}
    >
      {/* CSS-driven swap via the .dark class — no hydration flash, no mounted state */}
      <Sun
        className="size-[18px] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0 motion-reduce:transition-none"
        aria-hidden
      />
      <Moon
        className="absolute size-[18px] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100 motion-reduce:transition-none"
        aria-hidden
      />
    </button>
  );
}
