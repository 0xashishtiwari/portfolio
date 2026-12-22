"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import SectionHeading from "@/components/section-heading";
import SideNote from "@/components/side-note";
import { cn } from "@/lib/utils";

type Book = {
  title: string;
  author: string;
  height: number;
  width: number;
  spineClass: string;
  titleClass: string;
  coverClass: string;
  note: string;
  idea: string;
  year: string;
  genre: string;
  takeaways: string[];
  tags: string[];
};

const BOOKS: Book[] = [
  {
    title: "Atomic Habits",
    author: "James Clear",
    height: 196,
    width: 46,
    spineClass: "bg-[#f5f1e6] text-stone-700",
    titleClass: "font-serif text-[17px]",
    coverClass: "font-serif text-[34px] leading-[1.08]",
    note: "The rare self-help book that respects systems over motivation. Tiny, boring improvements, compounded, and it reads like a debugging manual for everyday behaviour.",
    idea: "You do not rise to the level of your goals. You fall to the level of your systems.",
    year: "2018",
    genre: "Habits and self-improvement",
    takeaways: [
      "Small improvements compound over time",
      "Systems beat goals: design the process",
      "Identity-based habits stick longest",
    ],
    tags: ["Habits", "Systems", "Growth"],
  },
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    height: 182,
    width: 44,
    spineClass: "bg-white text-emerald-900",
    titleClass: "font-serif italic text-[16px]",
    coverClass: "font-serif italic text-[32px] leading-[1.12]",
    note: "Money books usually lie by omission; this one doesn't. It's really about behaviour, luck and knowing what enough looks like. Getting wealthy and staying wealthy are two different skills.",
    idea: "Wealth is what you don't see: money not yet spent, options not yet exercised.",
    year: "2020",
    genre: "Finance and behaviour",
    takeaways: [
      "Wealth is what you do not spend",
      "Behaviour matters more than spreadsheets",
      "Luck and risk sit at every tail",
    ],
    tags: ["Money", "Behaviour", "Luck"],
  },
  {
    title: "MEDITATIONS",
    author: "Marcus Aurelius",
    height: 206,
    width: 48,
    spineClass: "bg-neutral-900 text-amber-200",
    titleClass: "font-serif text-[16px] tracking-[0.18em]",
    coverClass: "font-serif text-[30px] tracking-[0.16em] leading-[1.2]",
    note: "A Roman emperor's private notebook, never meant to be published. Two thousand years later it still reads like a code review for your own thoughts.",
    idea: "You have power over your mind, not outside events. Realise this, and you will find strength.",
    year: "Written 161 to 180 AD",
    genre: "Stoic philosophy",
    takeaways: [
      "Separate what you control from what you do not",
      "Negative visualisation, practised daily",
      "Do the small duty in front of you",
    ],
    tags: ["Stoicism", "Mind", "Journal"],
  },
  {
    title: "DEEP WORK",
    author: "Cal Newport",
    height: 188,
    width: 44,
    spineClass: "bg-[#1d3557] text-white",
    titleClass: "font-sans text-[14px] font-bold tracking-[0.22em]",
    coverClass: "font-sans text-[34px] font-extrabold tracking-[0.14em] leading-[1.1]",
    note: "Made me treat attention like a build artifact: something you schedule, protect and measure. Hard to read about focus without immediately closing the book to go focus.",
    idea: "The ability to do deep work is becoming increasingly rare and increasingly valuable.",
    year: "2016",
    genre: "Focus and productivity",
    takeaways: [
      "Schedule deep blocks like meetings",
      "Embrace boredom to reset attention",
      "Rituals make focus a default, not a fight",
    ],
    tags: ["Focus", "Craft", "Productivity"],
  },
  {
    title: "SHOE DOG",
    author: "Phil Knight",
    height: 200,
    width: 46,
    spineClass: "bg-neutral-950 text-red-400",
    titleClass: "font-sans text-[15px] font-bold tracking-[0.2em]",
    coverClass: "font-sans text-[36px] font-extrabold tracking-[0.1em] leading-[1.1]",
    note: "The unpolished version of a success story: cash-flow scares, wrong turns and all. It reads less like a victory lap and more like a post-mortem that somehow worked out.",
    idea: "Belief, stubbornly held, can carry a company through years of almost.",
    year: "2016",
    genre: "Memoir and business",
    takeaways: [
      "Cash flow scares are part of the story",
      "Belief carries a company through almost",
      "The crazy idea only looks crazy later",
    ],
    tags: ["Memoir", "Startups", "Grit"],
  },
  {
    title: "Zero to One",
    author: "Peter Thiel",
    height: 178,
    width: 42,
    spineClass: "bg-[#e8e3d8] text-neutral-900",
    titleClass: "font-serif text-[16px]",
    coverClass: "font-serif text-[34px] leading-[1.1]",
    note: "Short, contrarian and weirdly practical. The question “what important truth do very few people agree with you on?” now shows up before almost every project I start.",
    idea: "Progress comes from monopoly moments, not copycat competition.",
    year: "2014",
    genre: "Startups and strategy",
    takeaways: [
      "Progress is vertical, not copycat",
      "Monopoly beats competition every time",
      "Ask what important truth few agree on",
    ],
    tags: ["Startups", "Strategy", "Contrarian"],
  },
  {
    title: "THE SUBTLE ART OF NOT GIVING A F*CK",
    author: "Mark Manson",
    height: 186,
    width: 50,
    spineClass: "bg-[#f25c05] text-white",
    titleClass: "font-sans text-[12px] font-extrabold tracking-[0.08em]",
    coverClass: "font-sans text-[26px] font-extrabold tracking-[0.04em] leading-[1.18]",
    note: "A hype-free reset on what to care about. Funny and blunt, and right about the uncomfortable part: good values are mostly choosing better problems to have.",
    idea: "What we need emotionally are better values, not better problems for their own sake.",
    year: "2016",
    genre: "Self-help and values",
    takeaways: [
      "Chase better problems, not easier ones",
      "Responsibility means owning your reactions",
      "Uncertainty is the honest starting point",
    ],
    tags: ["Values", "Mindset", "Humour"],
  },
  {
    title: "Steve Jobs",
    author: "Walter Isaacson",
    height: 214,
    width: 56,
    spineClass: "bg-white text-neutral-800",
    titleClass: "font-serif text-[20px]",
    coverClass: "font-serif text-[38px] leading-[1.05]",
    note: "Part biography, part warning label. Brilliant on taste, focus and saying no, and honest enough to show what that intensity cost the people around him.",
    idea: "Focus is saying no to a hundred good ideas along the way.",
    year: "2011",
    genre: "Biography",
    takeaways: [
      "Focus is saying no to good ideas",
      "Taste can be trained, not just inherited",
      "Intensity has a cost for people near it",
    ],
    tags: ["Biography", "Design", "Focus"],
  },
];

/** Kept in sync with the transition durations on the book layers below. */
const MOVE_MS = 650;
const COVER_MS = 750;

/**
 * A real 3D book: closed showcase (spine + page block visible), then the
 * front cover swings open on its hinge to reveal the first page.
 * Pure CSS 3D transforms: no library, no per-frame JS.
 */
function Book3D({
  book,
  angle,
  opened,
}: {
  book: Book;
  /** whole-book rotateY: edge-on at the shelf, flat once pulled out */
  angle: number;
  opened: boolean;
}) {
  return (
    <div
      className="book-3d relative transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      style={{
        width: 340,
        height: 480,
        transformStyle: "preserve-3d",
        transform: `rotateY(${angle}deg)`,
      }}
    >
      {/* back cover */}
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 rounded-r-[4px] rounded-l-[2px] brightness-[0.72] ring-1 ring-inset ring-black/10 dark:ring-white/15",
          book.spineClass
        )}
        style={{ transform: "translateZ(-28px)" }}
      />

      {/* spine (left thickness) */}
      <div
        aria-hidden
        className={cn(
          "absolute top-0 left-0 h-full w-[56px] brightness-[0.88] ring-1 ring-inset ring-black/10 dark:ring-white/15",
          book.spineClass
        )}
        style={{
          transformOrigin: "left center",
          transform: "translateZ(28px) rotateY(90deg)",
        }}
      />

      {/* page block: right edge with leaf lines */}
      <div
        aria-hidden
        className="absolute top-[5px] right-0 h-[calc(100%-10px)] w-[48px] bg-[repeating-linear-gradient(to_right,#f3eddb_0_2px,#ddd2b8_2px_3px)] dark:bg-[repeating-linear-gradient(to_right,#454033_0_2px,#2e2a21_2px_3px)]"
        style={{
          transformOrigin: "right center",
          transform: "translateZ(24px) rotateY(-90deg)",
        }}
      />
      {/* page block: bottom edge */}
      <div
        aria-hidden
        className="absolute right-[5px] bottom-0 h-[44px] w-[calc(100%-10px)] bg-[repeating-linear-gradient(to_bottom,#f3eddb_0_2px,#ddd2b8_2px_3px)] dark:bg-[repeating-linear-gradient(to_bottom,#454033_0_2px,#2e2a21_2px_3px)]"
        style={{
          transformOrigin: "bottom center",
          transform: "translateZ(-24px) rotateX(90deg)",
        }}
      />

      {/* first page surface (revealed when the cover swings open). Like a
          real page it is attached at the hinge and spans the full width;
          the opened cover becomes the left half of the spread. */}
      <div
        aria-hidden
        className="absolute top-[4px] right-[4px] bottom-[4px] left-0 overflow-hidden rounded-r-[3px] bg-[#fdfbf4] ring-1 ring-black/[0.04] dark:bg-[#2b2620] dark:ring-white/10"
        style={{ transform: "translateZ(23px)" }}
      />
      <div
        className="absolute top-[4px] right-[4px] bottom-[4px] left-0 overflow-hidden rounded-r-[3px] text-stone-800 dark:text-stone-200"
        style={{ transform: "translateZ(24px)" }}
      >
        {/* gutter shadow along the spine fold at the hinge */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-black/[0.14] to-transparent dark:from-black/40"
        />
        <div className="flex h-full flex-col px-6 py-6">
          <p className="font-mono text-[9px] font-medium tracking-[0.22em] text-stone-500 uppercase dark:text-stone-400">
            Why this one stays
          </p>
          <h3 className="mt-1.5 font-serif text-[21px] leading-[1.15]">
            {book.title}
          </h3>
          <p className="mt-0.5 text-[11px] text-stone-500 dark:text-stone-400">by {book.author}</p>
          <p className="mt-3.5 text-[12.5px] leading-[1.65] text-stone-700 dark:text-stone-300">
            {book.note}
          </p>
          <p className="mt-5 font-mono text-[9px] font-medium tracking-[0.22em] text-stone-500 uppercase dark:text-stone-400">
            What stayed with me
          </p>
          <ul className="mt-2.5 space-y-2 text-[12px] leading-[1.55] text-stone-700 dark:text-stone-300">
            {book.takeaways.map((item) => (
              <li key={item} className="flex gap-2">
                <span aria-hidden className="mt-[6px] size-1 shrink-0 rounded-full bg-[#e06a2c]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
            {book.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center rounded-md border border-dashed border-stone-400/70 px-2 py-0.5 text-[10px] font-medium text-stone-600 dark:border-stone-500/60 dark:text-stone-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* front cover: swings open on the left hinge */}
      <div
        className="book-cover absolute inset-0 transition-transform duration-[750ms] ease-[cubic-bezier(0.3,0.7,0.3,1)] motion-reduce:transition-none"
        style={{
          transformStyle: "preserve-3d",
          transformOrigin: "left center",
          transform: opened
            ? "rotateY(-168deg) translateZ(28px)"
            : "rotateY(0deg) translateZ(28px)",
        }}
      >
        {/* cover front */}
        <div
          className={cn(
            "absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-r-[5px] rounded-l-[2px] px-7 py-8 text-center shadow-[inset_4px_0_10px_rgba(0,0,0,0.18)] ring-1 ring-inset ring-black/10 [backface-visibility:hidden] dark:ring-white/15",
            book.spineClass
          )}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-3 rounded-[2px] border border-current opacity-25"
          />
          <p className="relative text-[11px] font-medium tracking-[0.28em] uppercase opacity-80">
            {book.author}
          </p>
          <p className={cn("relative px-1", book.coverClass)}>{book.title}</p>
          <div className="relative flex flex-col items-center gap-1.5">
            <span aria-hidden className="h-px w-10 bg-current opacity-40" />
            <span className="font-mono text-[9px] tracking-[0.3em] uppercase opacity-60">
              From the shelf
            </span>
          </div>
        </div>

        {/* inside cover (seen after opening) */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-r-[5px] rounded-l-[2px] bg-[#f7f2e2] px-8 text-center text-stone-800 [backface-visibility:hidden] dark:bg-[#38302a] dark:text-stone-100"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/[0.08] to-transparent"
          />
          <p className="relative font-mono text-[9px] tracking-[0.3em] text-stone-500 uppercase dark:text-stone-400">
            Inside cover
          </p>
          <p className="relative mt-3 font-serif text-[22px] leading-[1.15]">{book.title}</p>
          <p className="relative mt-1.5 text-[11px] tracking-[0.18em] text-stone-500 uppercase dark:text-stone-400">
            {book.author}
          </p>
          <div aria-hidden className="relative mt-5 h-px w-10 bg-[#e06a2c]" />
          <div className="relative mt-5 space-y-3">
            <p>
              <span className="block font-mono text-[8px] font-medium tracking-[0.22em] text-stone-500 uppercase dark:text-stone-400">
                Year
              </span>
              <span className="mt-0.5 block text-[12px] font-medium">{book.year}</span>
            </p>
            <p>
              <span className="block font-mono text-[8px] font-medium tracking-[0.22em] text-stone-500 uppercase dark:text-stone-400">
                Genre
              </span>
              <span className="mt-0.5 block text-[12px] font-medium">{book.genre}</span>
            </p>
          </div>
          <p className="relative mt-6 font-serif text-[16px] leading-snug italic">
            “{book.idea}”
          </p>
        </div>
      </div>
    </div>
  );
}

type Pulling = {
  book: Book;
  /** spine centre on screen when clicked */
  cx: number;
  cy: number;
  height: number;
};

export default function BookshelfSection() {
  const [pulling, setPulling] = useState<Pulling | null>(null);
  // 0 = at the shelf, edge-on · 1 = centred, closed · 2 = cover open.
  // Closing replays this backwards: 2 to 1 (cover shuts), then 1 to 0
  // (flies back into its slot), and only then is it unmounted. Removing it
  // mid-flight is what made the close pop out of existence.
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  const [isClosing, setIsClosing] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const closingRef = useRef(false);
  const closeBookRef = useRef<() => void>(() => {});
  const reduceMotion = useReducedMotion();

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };
  const after = (ms: number, fn: () => void) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  };

  const moveMs = reduceMotion ? 0 : MOVE_MS;
  const coverMs = reduceMotion ? 0 : COVER_MS;

  const openBook = (
    book: Book,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    clearTimers();
    closingRef.current = false;
    setIsClosing(false);
    triggerRef.current = e.currentTarget;
    const r = e.currentTarget.getBoundingClientRect();
    setPhase(0);
    setPulling({ book, cx: r.left + r.width / 2, cy: r.top + r.height / 2, height: r.height });
    // Lift off the shelf and settle centred, then swing the cover open.
    after(reduceMotion ? 30 : 60, () => setPhase(1));
    after(reduceMotion ? 60 : 60 + moveMs, () => setPhase(2));
  };

  const closeBook = () => {
    if (!pulling || closingRef.current) return;
    closingRef.current = true;
    setIsClosing(true);
    clearTimers();
    const finish = () => {
      setPulling(null);
      closingRef.current = false;
      setIsClosing(false);
      triggerRef.current?.focus();
      triggerRef.current = null;
    };
    if (phase === 2 && !reduceMotion) {
      // Shut the cover first, then fly back to the slot.
      setPhase(1);
      after(coverMs + 30, () => setPhase(0));
      after(coverMs + moveMs + 60, finish);
    } else {
      setPhase(0);
      after(reduceMotion ? 30 : moveMs + 40, finish);
    }
  };

  // Keep the Escape handler pointed at the latest closeBook (it closes
  // differently depending on the current phase) without re-subscribing.
  useEffect(() => {
    closeBookRef.current = closeBook;
  });

  // Cancel any pending animation timers on unmount.
  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    if (!pulling) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBookRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pulling]);

  // Lock scroll + focus close while the book is out; hide the cat too.
  useEffect(() => {
    if (!pulling) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const cat = document.getElementById("oneko");
    const prevCatDisplay = cat?.style.display ?? "";
    if (cat) cat.style.display = "none";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      if (cat) cat.style.display = prevCatDisplay;
    };
  }, [pulling]);

  const vw = typeof window !== "undefined" ? window.innerWidth : 1024;
  const vh = typeof window !== "undefined" ? window.innerHeight : 768;
  // Fit the whole open spread (680×480) inside the viewport, whichever is tighter.
  const fitScale = Math.min((vh - 110) / 480, (vw - 24) / 680);
  const baseScale = vw < 420 ? 0.6 : vw < 640 ? 0.7 : vw < 1024 ? 0.9 : 1;
  const finalScale = Math.max(0.34, Math.min(baseScale, fitScale));
  const startScale = pulling ? pulling.height / 480 : 0.42;
  const angle = phase === 0 ? -70 : 0;
  // Phase 1 already sits half a cover-width right of centre, so when the
  // cover swings open in phase 2 the spread lands centred, with no drift
  // during the swing. Closing mirrors this: the cover shuts onto a book
  // that is already in its centred spot, then the whole book flies home.
  const pullTransform = pulling
    ? phase === 0
      ? `translate3d(${pulling.cx - vw / 2}px, ${pulling.cy - vh / 2}px, 0) scale(${startScale})`
      : `translate3d(${170 * finalScale}px, 0, 0) scale(${finalScale})`
    : undefined;

  return (
    <section
      id="bookshelf"
      className="relative scroll-mt-24 border-t border-dashed border-border pt-6"
      aria-labelledby="bookshelf-heading"
    >
      <SideNote text="Click a spine to open it" />
      <SectionHeading title="Bookshelf" id="bookshelf-heading" />

      <div className="px-6 pt-5 pb-6">
        <ul
          aria-label="Books on my shelf. Activate a book to open it"
          className="flex items-end justify-center gap-[5px] overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {BOOKS.map((book) => (
            <li key={book.title} className="shrink-0">
              <button
                type="button"
                onClick={(e) => openBook(book, e)}
                aria-haspopup="dialog"
                aria-expanded={pulling?.book.title === book.title}
                aria-label={`Pull ${book.title} from the shelf`}
                title={`${book.title} by ${book.author}`}
                className={cn(
                  "group relative flex cursor-pointer flex-col items-center overflow-hidden rounded-t-[3px] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06),1px_0_2px_rgba(0,0,0,0.08),0_8px_18px_-10px_rgba(0,0,0,0.35)] ring-1 ring-inset ring-black/10 transition-[transform,opacity] duration-200 ease-out hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.98] dark:ring-white/20 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1),0_10px_22px_-10px_rgba(0,0,0,0.9)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                  // spineClass carries the text colour too: without it on the
                  // button, titles inherit the page colour and vanish on
                  // half the spines in each theme.
                  book.spineClass,
                  pulling?.book.title === book.title && "opacity-0"
                )}
                style={{ height: book.height, width: book.width }}
              >
                <span
                  className={`absolute inset-0 ${book.spineClass}`}
                  aria-hidden
                />
                <span
                  aria-hidden
                  className="absolute inset-x-2 top-2.5 h-px bg-current opacity-25"
                />
                <span
                  aria-hidden
                  className="absolute inset-x-2 bottom-14 h-px bg-current opacity-25"
                />
                <span className="relative flex flex-1 items-center justify-center py-4">
                  <span
                    className={`whitespace-nowrap [writing-mode:vertical-rl] ${book.titleClass}`}
                  >
                    {book.title}
                  </span>
                </span>
                <span className="relative pb-3 whitespace-nowrap text-[8px] font-medium tracking-[0.14em] uppercase opacity-60 [writing-mode:vertical-rl]">
                  {book.author}
                </span>
              </button>
            </li>
          ))}
        </ul>

        {/* shelf plank */}
        <div
          aria-hidden
          className="mx-auto mt-0 h-3 max-w-[640px] rounded-full bg-neutral-300/80 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.25)] dark:bg-neutral-700/80 dark:shadow-[0_12px_24px_-12px_rgba(0,0,0,0.9)]"
        />
        <p className="mt-3 text-center font-mono text-[11px] text-muted-foreground/80">
          Click a book to open it
        </p>
      </div>

      {/* Pulled-out book: no card. The book itself travels from the
          clicked spine to centre stage, then its cover swings open.
          Portalled to the body: inside the scroll-reveal wrapper a
          transformed ancestor would trap position:fixed to that wrapper,
          shrinking the stage to the section box instead of the viewport. */}
      {pulling &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${pulling.book.title} by ${pulling.book.author}`}
            className="fixed inset-0 z-50"
            style={{ perspective: "1800px" }}
          >
          <button
            type="button"
            aria-label="Put the book back"
            onClick={closeBook}
            className="absolute inset-0 cursor-default bg-black/20 backdrop-blur-[3px] dark:bg-black/60"
          />
          <button
            ref={closeRef}
            type="button"
            onClick={closeBook}
            aria-label="Put the book back on the shelf"
            className="absolute top-4 right-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full border border-black/5 bg-white/90 text-neutral-700 shadow-[0_2px_10px_rgba(0,0,0,0.18)] transition hover:bg-white focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none dark:bg-neutral-800/90 dark:text-neutral-200"
          >
            <X className="size-5" aria-hidden />
          </button>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div
              className="relative transition-transform duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d] motion-reduce:transition-none"
              style={{ transform: pullTransform }}
            >
              {/* floor shadow: rides along under the book instead of sitting
                  at centre stage while the book is still at the shelf */}
              <div
                aria-hidden
                className={cn(
                  "absolute -bottom-4 h-5 -translate-x-1/2 rounded-full bg-black/35 blur-xl transition-[left,width,opacity] duration-[650ms] ease-out motion-reduce:transition-none",
                  phase === 2 ? "left-0 w-[200%]" : "left-1/2 w-[110%]"
                )}
                style={{ opacity: phase === 0 ? 0 : 1 }}
              />
              <Book3D
                book={pulling.book}
                angle={angle}
                opened={phase === 2}
              />
            </div>
          </div>

          <p className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[10px] tracking-[0.18em] whitespace-nowrap text-foreground/70 uppercase dark:text-white/80">
            {isClosing
              ? "Putting it back on the shelf…"
              : phase === 2
                ? "Click outside or press esc to put it back"
                : "Pulling it off the shelf…"}
          </p>
          </div>,
          document.body
        )}
    </section>
  );
}
