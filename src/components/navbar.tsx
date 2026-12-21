"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { DATA } from "@/data/resume";
import { ModeToggle } from "@/components/mode-toggle";
import { CatToggle } from "@/components/oneko-cat";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/#currently" },
  { label: "Projects", href: "/#projects" },
  { label: "Blog", href: "/blog" },
] as const;

const linkClass =
  "link-underline pb-0.5 text-[15px] font-medium transition-[color,transform] hover:text-accent-solid active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none sm:text-base";

// Scrolled state via useSyncExternalStore: passive listener, automatic
// cleanup on unmount, and no hydration mismatch (server snapshot = false).
function subscribeToScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function getScrolledSnapshot() {
  return window.scrollY > 8;
}

function getServerSnapshot() {
  return false;
}

export default function Navbar() {
  const pathname = usePathname();
  const onBlog = pathname.startsWith("/blog");
  const scrolled = useSyncExternalStore(
    subscribeToScroll,
    getScrolledSnapshot,
    getServerSnapshot
  );

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-[background-color,border-color] duration-200 ease-out motion-reduce:transition-none",
        scrolled
          ? "border-b border-border/60 bg-background/70 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 w-full max-w-[800px] items-center justify-end px-5 sm:px-6">
        <nav aria-label="Primary" className="flex items-center gap-4 min-[420px]:gap-6 sm:gap-7">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/blog" ? onBlog : link.href === "/" ? pathname === "/" : false;
            return (
              <Link
                key={link.label}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  linkClass,
                  link.label === "Home" && "hidden min-[420px]:inline",
                  active ? "text-accent-solid" : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <a
            href={DATA.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline hidden pb-0.5 text-[15px] font-medium text-muted-foreground transition-[color,transform] hover:text-accent-solid active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none min-[420px]:inline sm:text-base"
          >
            Resume
          </a>
          <CatToggle />
          <ModeToggle className="-ml-1 -mr-2" />
        </nav>
      </div>
    </header>
  );
}
