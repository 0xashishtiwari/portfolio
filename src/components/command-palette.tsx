"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { DATA } from "@/data/resume";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export type PalettePost = { title: string; href: string };

type Item = {
  label: string;
  hint?: string;
  href: string;
  external?: boolean;
  group: string;
};

const SECTIONS: Item[] = [
  { label: "Currently", href: "/#currently", group: "Navigate" },
  { label: "Work", href: "/#projects", group: "Navigate" },
  { label: "Education", href: "/#education", group: "Navigate" },
  { label: "Socials", href: "/#socials", group: "Navigate" },
  { label: "Stack", href: "/#stack", group: "Navigate" },
  { label: "About", href: "/#about", group: "Navigate" },
  { label: "Writing", href: "/#writing", group: "Navigate" },
  { label: "Blog: all posts", href: "/blog", group: "Navigate" },
  { label: "Activity", href: "/#coding", group: "Navigate" },
  { label: "Bookshelf", href: "/#bookshelf", group: "Navigate" },
];

const ELSEWHERE: Item[] = [
  {
    label: "GitHub",
    hint: DATA.contact.social.GitHub.url.replace("https://github.com/", "@"),
    href: DATA.contact.social.GitHub.url,
    external: true,
    group: "Elsewhere",
  },
  {
    label: "LinkedIn",
    href: DATA.contact.social.LinkedIn.url,
    external: true,
    group: "Elsewhere",
  },
  { label: "Resume", href: DATA.resumeUrl, external: true, group: "Elsewhere" },
  {
    label: "Email",
    hint: DATA.contact.email,
    href: `mailto:${DATA.contact.email}`,
    group: "Elsewhere",
  },
];

const whiteButtonClass =
  "inline-flex size-10 cursor-pointer items-center justify-center rounded-xl border border-black/5 bg-white/90 text-neutral-700 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-[background-color,transform,color] hover:bg-white hover:text-foreground active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-white/10 dark:bg-neutral-800/80 dark:text-neutral-200 dark:hover:bg-neutral-700/80 dark:hover:text-white motion-reduce:transition-none";

export default function CommandPalette({ posts }: { posts: PalettePost[] }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const items = useMemo<Item[]>(() => {
    const postItems: Item[] = posts.map((post) => ({
      label: post.title,
      href: post.href,
      group: "Blog posts",
    }));
    return [...SECTIONS, ...postItems, ...ELSEWHERE];
  }, [posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint?.toLowerCase().includes(q)
    );
  }, [items, query]);

  const groups = useMemo(() => {
    const order = ["Navigate", "Blog posts", "Elsewhere"];
    return order
      .map((name) => ({
        name,
        items: filtered.filter((item) => item.group === name),
      }))
      .filter((group) => group.items.length > 0);
  }, [filtered]);

  const openPalette = () => {
    setQuery("");
    setActive(0);
    setOpen(true);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          setOpen(false);
        } else {
          openPalette();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(raf);
  }, [open]);

  // Keep the keyboard-active row visible inside the list viewport.
  useEffect(() => {
    if (!open) return;
    listRef.current
      ?.querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((v) => Math.min(v + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((v) => Math.max(v - 1, 0));
    } else if (e.key === "Enter") {
      const item = filtered[active];
      if (!item) return;
      e.preventDefault();
      setOpen(false);
      if (item.external) {
        window.open(item.href, "_blank", "noopener,noreferrer");
      } else if (item.href.startsWith("mailto:")) {
        window.location.href = item.href;
      } else {
        window.location.href = item.href;
      }
    }
  };

  let flatIndex = -1;

  return (
    <>
      <button
        type="button"
        aria-label="Search (Ctrl+K)"
        title="Search (Ctrl+K)"
        onClick={openPalette}
        className={whiteButtonClass}
      >
        <Search className="size-[18px]" aria-hidden />
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          showClose={false}
          className="top-[16%] w-[calc(100%-2rem)] max-w-[480px] translate-y-0 gap-0 overflow-hidden rounded-2xl border-border bg-background p-0 shadow-2xl sm:w-full"
          aria-describedby={undefined}
        >
          <DialogTitle className="sr-only">Search</DialogTitle>

          <div className="flex items-center gap-2.5 border-b border-border px-4">
            <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKeyDown}
              placeholder="Search sections, posts, links…"
              aria-label="Search"
              className="h-12 w-full bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close search"
              className="shrink-0 cursor-pointer rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              ESC
            </button>
          </div>

          <div
            ref={listRef}
            className="max-h-[min(380px,calc(100dvh-190px))] overflow-y-auto p-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filtered.length === 0 ? (
              <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                No results for “{query}”
              </p>
            ) : (
              groups.map((group) => (
                <div key={group.name} className="mb-1 last:mb-0">
                  <p className="px-3 pt-2 pb-1 font-mono text-[10px] font-medium tracking-[0.14em] text-muted-foreground/80 uppercase">
                    {group.name}
                  </p>
                  <ul>
                    {group.items.map((item) => {
                      flatIndex += 1;
                      const idx = flatIndex;
                      const isActive = idx === active;
                      const external = item.external;
                      const className = cn(
                        "flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-3 py-[7px] text-sm transition-colors",
                        isActive
                          ? "bg-muted text-foreground"
                          : "text-muted-foreground"
                      );
                      const inner = (
                        <>
                          <span
                            className={cn(
                              "min-w-0 flex-1 truncate",
                              isActive
                                ? "font-medium text-foreground"
                                : "text-foreground/85"
                            )}
                          >
                            {item.label}
                          </span>
                          {item.hint && (
                            <span className="shrink-0 font-mono text-xs text-muted-foreground">
                              {item.hint}
                            </span>
                          )}
                          {external && (
                            <ArrowUpRight
                              className="size-3.5 shrink-0 text-muted-foreground/60"
                              aria-hidden
                            />
                          )}
                        </>
                      );
                      return (
                        <li key={`${item.group}-${item.label}`}>
                          {external || item.href.startsWith("mailto:") ? (
                            <a
                              href={item.href}
                              {...(external
                                ? { target: "_blank", rel: "noopener noreferrer" }
                                : {})}
                              onClick={() => setOpen(false)}
                              onMouseEnter={() => setActive(idx)}
                              data-active={isActive || undefined}
                              className={className}
                            >
                              {inner}
                            </a>
                          ) : (
                            <Link
                              href={item.href}
                              onClick={() => setOpen(false)}
                              onMouseEnter={() => setActive(idx)}
                              data-active={isActive || undefined}
                              className={className}
                            >
                              {inner}
                            </Link>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>

          <div className="flex items-center gap-4 border-t border-border bg-muted/40 px-4 py-2 text-[11px] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-border bg-background px-1 py-px font-mono text-[10px]">↑↓</kbd> navigate
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-border bg-background px-1 py-px font-mono text-[10px]">↵</kbd> open
            </span>
            <span className="inline-flex items-center gap-1.5">
              <kbd className="rounded border border-border bg-background px-1 py-px font-mono text-[10px]">esc</kbd> close
            </span>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
