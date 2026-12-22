import { cn } from "@/lib/utils";

/**
 * Handwritten margin note with a drawn arrow pointing at its section.
 * Only rendered on xl screens, where the frame leaves gutter room.
 * `side` chooses which gutter; the arrow SVG curves from note to frame.
 */
export default function SideNote({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-8 left-full z-0 ml-10 hidden w-44 -rotate-2 select-none xl:block",
        className
      )}
    >
      <span className="block font-serif text-[19px] leading-snug text-muted-foreground italic">
        {text}
      </span>
      <svg
        aria-hidden
        focusable="false"
        viewBox="0 0 72 52"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mt-1 ml-[-52px] w-[72px] text-muted-foreground/70"
      >
        <path d="M64 6C62 24 46 40 13 40M22 32c-3 3-5 6-7 10 4-1 8-2 12-4" />
      </svg>
    </div>
  );
}
