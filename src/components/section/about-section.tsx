"use client";

import { useEffect, useState, type ReactNode } from "react";
import SideNote from "@/components/side-note";

function greetingForHour(hour: number): string {
  if (hour >= 5 && hour < 12) return "Good morning";
  if (hour >= 12 && hour < 17) return "Good afternoon";
  if (hour >= 17 && hour < 22) return "Good evening";
  return "Good night";
}

const lead = "font-semibold text-foreground";

/** Inline sticker emoji sitting inside the sentence, like a tiny GIF. */
function Sticker({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="mx-1 inline-block align-[-0.18em] text-[1.15em] leading-none select-none"
    >
      {children}
    </span>
  );
}

const ABOUT_ITEMS: ReactNode[] = [
  <>
    <span className={lead}>I&apos;m Ashish, a CS undergraduate at OIST Bhopal</span>{" "}
    <Sticker>🎓</Sticker> who likes taking products from a rough idea to the
    APIs, data models, and interfaces people actually touch.
  </>,
  <>
    <span className={lead}>Most of my learning happens by building</span>{" "}
    <Sticker>🛠️</Sticker> shipping backends, wiring up queues and containers,
    then breaking things until the system makes sense.
  </>,
  <>
    <span className={lead}>Lately I&apos;ve been deep in AI-powered apps</span>{" "}
    <Sticker>🤖</Sticker> multi-provider LLM pipelines and agent workflows,
    using AI where it adds real value instead of forcing it everywhere.
  </>,
  <>
    <span className={lead}>Outside of projects, I&apos;m usually on LeetCode</span>{" "}
    <Sticker>🧪</Sticker> poking at new tools, or turning a half-formed idea
    into the next build.
  </>,
];

export default function AboutSection() {
  // SSR/first paint falls back to a neutral greeting; the visitor-local
  // time greeting swaps in on the next frame after mount.
  const [greeting, setGreeting] = useState("Hello there");

  useEffect(() => {
    const id = requestAnimationFrame(() =>
      setGreeting(greetingForHour(new Date().getHours()))
    );
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <section
      id="about"
      className="relative scroll-mt-24 border-t border-dashed border-border pt-6"
      aria-labelledby="about-heading"
    >
      <SideNote text="A little about me" />
      {/* corner mascots straddling the top rule */}
      <span
        aria-hidden
        className="pointer-events-none absolute top-0 left-6 z-10 -translate-y-[68%] -rotate-6 text-[38px] leading-none select-none sm:text-[44px]"
      >
        🕵️‍♂️
      </span>
      <span
        aria-hidden
        className="pointer-events-none absolute top-0 right-6 z-10 translate-y-[-68%] rotate-6 text-[36px] leading-none select-none sm:text-[42px]"
      >
        🌟
      </span>

      <div className="border-b border-dashed border-border/70 px-6 pt-1 pb-4">
        <h2
          id="about-heading"
          className="font-serif text-[27px] leading-none font-normal text-foreground italic sm:text-[30px]"
        >
          {greeting} !
        </h2>
      </div>

      <ul className="list-disc space-y-4 px-6 py-5 pl-11 text-[15px] leading-[1.75] text-muted-foreground marker:text-muted-foreground/60 sm:text-base">
        {ABOUT_ITEMS.map((content, i) => (
          <li key={i}>{content}</li>
        ))}
      </ul>
    </section>
  );
}
