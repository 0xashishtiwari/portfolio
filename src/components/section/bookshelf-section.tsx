"use client";

import { memo, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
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

/**
 * A real 3D book shown closed: back cover, spine thickness, page block,
 * and the front cover. The whole book rotates via `angle` (edge-on in
 * its slot, flat facing the viewer once pulled out on the shelf).
 * Pure CSS 3D transforms: no library, no per-frame JS.
 */
function Book3D({
  book,
  angle,
}: {
  book: Book;
  /** whole-book rotateY: edge-on at the shelf, flat once pulled out */
  angle: number;
}) {
  return (
    <div
      className="book-3d relative transition-transform duration-[650ms] ease-[cubic-bezier(0.34,1.3,0.64,1)] [will-change:transform] motion-reduce:transition-none"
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

      {/* front cover */}
      <div
        className="book-cover absolute inset-0"
        style={{ transform: "translateZ(28px)" }}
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

      </div>
    </div>
  );
}

/** Shelf re-renders (hover/open state) don't need to rebuild the
    layered 3D book when its props are unchanged. */
const MemoizedBook3D = memo(Book3D);

export default function BookshelfSection() {
  const [opened, setOpened] = useState<Book | null>(null);
  // false = book in its slot (spine width, edge-on); true = pulled out,
  // slot widened, front cover facing the viewer. Closing replays this
  // backwards and only then unmounts the book, so it never pops away.
  const [present, setPresent] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number[]>([]);
  const closingRef = useRef(false);
  const closeBookRef = useRef<() => void>(() => {});
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const reduceMotion = useReducedMotion();

  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    rafRef.current.forEach((id) => cancelAnimationFrame(id));
    rafRef.current = [];
  };
  const after = (ms: number, fn: () => void) => {
    timersRef.current.push(window.setTimeout(fn, ms));
  };
  // Double rAF: run fn once the just-mounted frame has actually painted,
  // so the expand transition starts from a committed style (a fixed delay
  // guesses at this and can fire before the first paint on a busy frame).
  const afterNextFrame = (fn: () => void) => {
    rafRef.current.push(
      requestAnimationFrame(() =>
        rafRef.current.push(requestAnimationFrame(fn))
      )
    );
  };

  const openBook = (
    book: Book,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    clearTimers();
    closingRef.current = false;
    triggerRef.current = e.currentTarget;
    setOpened(book);
    setPresent(false);
    if (reduceMotion) {
      after(30, () => setPresent(true));
    } else {
      afterNextFrame(() => setPresent(true));
    }
  };

  const closeBook = () => {
    if (!opened || closingRef.current) return;
    closingRef.current = true;
    clearTimers();
    setPresent(false);
    after(reduceMotion ? 30 : MOVE_MS + 40, () => {
      setOpened(null);
      closingRef.current = false;
      triggerRef.current?.focus({ preventScroll: true });
      triggerRef.current = null;
    });
  };

  // Keep the Escape handler pointed at the latest closeBook without
  // re-subscribing.
  useEffect(() => {
    closeBookRef.current = closeBook;
  });

  // Cancel any pending animation timers on unmount.
  useEffect(() => () => clearTimers(), []);

  // Stagger the books in one by one the first time the shelf scrolls
  // into view (the .book-in animation itself is disabled for
  // reduced-motion users in globals.css).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!opened) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBookRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [opened]);

  // Move focus to the pulled-out book's put-back button once it is out.
  useEffect(() => {
    if (present) closeRef.current?.focus({ preventScroll: true });
  }, [present]);

  return (
    <section
      ref={sectionRef}
      id="bookshelf"
      className="relative scroll-mt-24 border-t border-dashed border-border pt-6"
      aria-labelledby="bookshelf-heading"
    >
      <SideNote text="Click a spine to open it" />
      <SectionHeading title="Bookshelf" id="bookshelf-heading" />

      <div className="px-6 pt-5 pb-6">
        <ul
          aria-label="Books on my shelf. Activate a book to open it"
          className="flex items-end justify-center gap-[5px] overflow-x-auto px-1 pt-2 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {BOOKS.map((book, i) => {
            const isOpen = opened?.title === book.title;
            const finalScale = book.height / 480;
            const openWidth = Math.round(340 * finalScale);
            // scale at which the edge-on book projects to spine width:
            // 340*cos(70°) + 56*sin(70°) ≈ 169
            const startScale = book.width / 169;
            return (
              <li
                key={book.title}
                className={cn(
                  "relative shrink-0 transition-[width] duration-[650ms] ease-[cubic-bezier(0.34,1.3,0.64,1)] motion-reduce:transition-none",
                  inView ? "book-in" : "opacity-0"
                )}
                style={{
                  height: book.height,
                  width: isOpen && present ? openWidth : book.width,
                  ...(inView ? { animationDelay: `${i * 70}ms` } : {}),
                }}
              >
                <button
                  type="button"
                  onClick={(e) => openBook(book, e)}
                  aria-expanded={isOpen}
                  aria-label={
                    isOpen
                      ? `${book.title} is open`
                      : `Open ${book.title} by ${book.author}`
                  }
                  title={`${book.title} by ${book.author}`}
                  tabIndex={isOpen && present ? -1 : undefined}
                  className={cn(
                    "group relative flex h-full w-full cursor-pointer flex-col items-center overflow-hidden rounded-t-[3px] shadow-[inset_0_0_0_1px_rgba(0,0,0,0.06),1px_0_2px_rgba(0,0,0,0.08),0_8px_18px_-10px_rgba(0,0,0,0.35)] ring-1 ring-inset ring-black/10 transition-[transform,opacity] duration-200 ease-out hover:-translate-y-1.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none active:scale-[0.98] dark:ring-white/20 dark:shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1),0_10px_22px_-10px_rgba(0,0,0,0.9)] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
                    // spineClass carries the text colour too: without it on the
                    // button, titles inherit the page colour and vanish on
                    // half the spines in each theme. The spine hides while
                    // its book is pulled out and fades back under it as the
                    // book returns, so the slot is never empty.
                    book.spineClass,
                    isOpen &&
                      present &&
                      "pointer-events-none opacity-0"
                  )}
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

                {isOpen && (
                  <>
                    {/* soft shadow pooled under the pulled-out book */}
                    <div
                      aria-hidden
                      className="absolute -bottom-1.5 left-1/2 h-3 w-[85%] -translate-x-1/2 rounded-full bg-black/30 blur-md transition-opacity duration-[650ms] motion-reduce:transition-none dark:bg-black/50"
                      style={{ opacity: present ? 1 : 0 }}
                    />
                    <div className="absolute bottom-0 left-0 h-full w-full [perspective:1200px]">
                      {/* absolute bottom-0 anchors the 480px layout box to
                          the shelf baseline: scaling from a top-anchored
                          box would render the book below the shelf */}
                      <div
                        className="absolute bottom-0 left-0 origin-bottom-left transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.34,1.3,0.64,1)] [will-change:transform] motion-reduce:transition-none"
                        style={{
                          transform: `translateY(${present ? -6 : 0}px) scale(${present ? finalScale : startScale})`,
                          opacity: present ? 1 : 0,
                        }}
                      >
                        <MemoizedBook3D
                          book={book}
                          angle={present ? 0 : -70}
                        />
                      </div>
                      {/* click-catcher over the pulled-out book; also the
                          keyboard close target (focus lands here on open) */}
                      <button
                        ref={closeRef}
                        type="button"
                        aria-label={`Put ${book.title} back on the shelf`}
                        onClick={closeBook}
                        className="absolute inset-0 h-full w-full cursor-pointer focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      />
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>

        {/* shelf plank */}
        <div
          aria-hidden
          className="mx-auto mt-0 h-3 max-w-[640px] rounded-full bg-neutral-300/80 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.25)] dark:bg-neutral-700/80 dark:shadow-[0_12px_24px_-12px_rgba(0,0,0,0.9)]"
        />

      </div>
    </section>
  );
}
