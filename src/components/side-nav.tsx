"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const ITEMS = [
  { label: "Top", href: "#hero", id: "hero" },
  { label: "Currently", href: "#currently", id: "currently" },
  { label: "Work", href: "#projects", id: "projects" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Socials", href: "#socials", id: "socials" },
  { label: "Stack", href: "#stack", id: "stack" },
  { label: "About", href: "#about", id: "about" },
  { label: "Writing", href: "#writing", id: "writing" },
  { label: "Activity", href: "#coding", id: "coding" },
  { label: "Bookshelf", href: "#bookshelf", id: "bookshelf" },
] as const;

/**
 * Ruler-style scroll-spy rail fixed to the left gutter (wide screens only):
 * major ticks per section, minor ticks between, active label in a pill.
 */
export default function SideNav() {
  const [active, setActive] = useState<string>("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    for (const item of ITEMS) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed top-1/2 left-5 z-40 hidden -translate-y-1/2 min-[1100px]:block"
    >
      <div className="relative flex h-[min(400px,58vh)] flex-col justify-between">
        {/* vertical rule */}
        <span
          aria-hidden
          className="absolute top-1.5 bottom-1.5 left-[4px] w-px bg-border"
        />

        {ITEMS.map((item, i) => {
          const isActive = active === item.id;
          return (
            <div key={item.id} className="group relative flex items-center">
              {/* minor ruler ticks between major sections */}
              {i < ITEMS.length - 1 && (
                <>
                  {[0.28, 0.5, 0.72].map((pos) => (
                    <span
                      key={pos}
                      aria-hidden
                      className="absolute left-[2px] block h-px w-[7px] bg-neutral-300 dark:bg-neutral-700"
                      style={{ top: `${pos * 100}%`, marginTop: "28px" }}
                    />
                  ))}
                </>
              )}

              <a
                href={item.href}
                aria-current={isActive ? "true" : undefined}
                onClick={() => setActive(item.id)}
                className="flex items-center gap-2.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span
                  aria-hidden
                  className={cn(
                    "relative z-10 block shrink-0 transition-all duration-200 motion-reduce:transition-none",
                    isActive
                      ? "h-[2px] w-3 bg-foreground"
                      : "h-px w-2 bg-neutral-400 group-hover:w-3 group-hover:bg-neutral-600 dark:bg-neutral-500 dark:group-hover:bg-neutral-300"
                  )}
                />
                <span
                  className={cn(
                    "font-inter rounded-full px-2 py-[3px] text-[12.5px] leading-tight whitespace-nowrap transition-colors duration-200 motion-reduce:transition-none",
                    isActive
                      ? "bg-muted font-medium text-foreground ring-1 ring-border"
                      : "text-neutral-400 group-hover:text-neutral-600 dark:text-neutral-500 dark:group-hover:text-neutral-300"
                  )}
                >
                  {item.label}
                </span>
              </a>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
