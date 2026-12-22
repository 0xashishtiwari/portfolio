"use client";

import Link from "next/link";
import { DATA } from "@/data/resume";
import { ModeToggle } from "@/components/mode-toggle";
import { CatToggle } from "@/components/oneko-cat";
import CommandPalette, {
  type PalettePost,
} from "@/components/command-palette";

/** Pixel "A" monogram, two-tone blue like a dot-matrix logo. */
const PIXEL_A = [
  ".###.",
  "#...#",
  "#...#",
  "#####",
  "#...#",
  "#...#",
  "#...#",
];

function PixelLogo() {
  return (
    <svg
      viewBox="0 0 5 7"
      width="26"
      height="37"
      aria-hidden
      shapeRendering="crispEdges"
      className="shrink-0 transition-transform duration-200 ease-out group-hover:scale-105 motion-reduce:transition-none"
    >
      {PIXEL_A.flatMap((row, r) =>
        row.split("").map((cell, c) =>
          cell === "#" ? (
            <rect
              key={`${r}-${c}`}
              x={c}
              y={r}
              width={1}
              height={1}
              fill={(r + c) % 4 === 0 ? "#16324f" : "#2f6fb4"}
            />
          ) : null
        )
      )}
    </svg>
  );
}

/** Little branch glyph beside the logo (desktop only). */
function BranchMark() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className="ml-2 hidden size-4 shrink-0 text-muted-foreground/70 md:block"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="3" cy="4" r="1.25" fill="currentColor" stroke="none" />
      <path d="M7.5 4H13M3 9v3h5" />
      <circle cx="12.5" cy="12" r="1.25" fill="#2f6fb4" stroke="none" />
    </svg>
  );
}

const whitePillClass =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-black/5 bg-white/90 px-3.5 text-neutral-700 shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition-[background-color,transform,color] hover:bg-white hover:text-foreground active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring dark:border-white/10 dark:bg-neutral-800/80 dark:text-neutral-200 dark:hover:bg-neutral-700/80 dark:hover:text-white motion-reduce:transition-none";

export default function Navbar({ posts }: { posts: PalettePost[] }) {
  const GitHubIcon = DATA.contact.social.GitHub.icon;

  return (
    <header className="pointer-events-none sticky top-3 z-40 mx-auto -mb-14 flex h-14 w-full max-w-[760px] items-center px-3 sm:top-4">
      <div className="pointer-events-auto flex h-14 w-full items-center justify-between gap-3 rounded-[28px] border border-white/50 bg-white/30 px-3 shadow-[0_8px_32px_-12px_rgba(22,50,79,0.35)] backdrop-blur-xl backdrop-saturate-150 dark:border-white/10 dark:bg-neutral-900/30">
        <Link
          href="/"
          aria-label="Home"
          className="group flex items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <PixelLogo />
          <BranchMark />
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          <CommandPalette posts={posts} />
          <a
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className={whitePillClass}
          >
            <GitHubIcon className="size-[18px]" aria-hidden />
          </a>
          <CatToggle />
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}
