"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import { DATA } from "@/data/resume";
import SectionHeading from "@/components/section-heading";
import Reveal from "@/components/reveal";
import { cn } from "@/lib/utils";

type Entry = (typeof DATA.featuredProjects)[number];

function CurrentlyEntry({ entry }: { entry: Entry }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const panelId = `currently-${entry.title.toLowerCase()}`;

  return (
    <div>
      <div className="group flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-[clamp(1.1875rem,2.5vw,1.3125rem)] font-bold leading-tight tracking-tight text-foreground">
              {entry.title}
            </h3>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={`${open ? "Hide" : "Show"} ${entry.title} details`}
              className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded text-muted-foreground opacity-0 transition-all hover:bg-accent hover:text-foreground active:scale-90 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring group-hover:opacity-100 motion-reduce:transition-none max-sm:opacity-70"
            >
              <ChevronDown
                className={cn(
                  "size-4 transition-transform duration-200 motion-reduce:transition-none",
                  open && "rotate-180"
                )}
                aria-hidden
              />
            </button>
          </div>
          <p className="mt-[5px] text-base text-muted-foreground">{entry.category}</p>
        </div>
        <p className="shrink-0 pt-0.5 text-right text-base font-medium tabular-nums text-muted-foreground">
          {entry.year}
        </p>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduceMotion ? { opacity: 1 } : { height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-4 pb-1">
              <p className="max-w-xl text-base leading-relaxed text-foreground/85">
                {entry.description}
              </p>
              <ul className="mt-4 max-w-xl space-y-3">
                {entry.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex gap-2.5 text-base leading-[1.6] text-muted-foreground"
                  >
                    <span
                      className="mt-[10px] size-1 shrink-0 rounded-full bg-muted-foreground/50"
                      aria-hidden
                    />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm font-medium tracking-wide text-muted-foreground sm:text-[15px]">
                {entry.technologies.join(" · ")}
              </p>
              <p className="mt-3.5 flex flex-wrap gap-x-6 gap-y-2 text-base">
                <a
                  href={entry.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1 font-semibold text-accent-solid transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Live demo
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
                <a
                  href={entry.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline inline-flex items-center gap-1 font-medium text-muted-foreground transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Github className="size-4" aria-hidden />
                  GitHub
                </a>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function CurrentlySection() {
  return (
    <section id="currently" aria-labelledby="currently-heading">
      <SectionHeading title="Currently" />
      <h2 id="currently-heading" className="sr-only">
        Currently
      </h2>
      <Reveal className="mt-6">
        <div className="flex flex-col gap-11">
          {DATA.featuredProjects.map((entry) => (
            <CurrentlyEntry key={entry.title} entry={entry} />
          ))}
          <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
            Outside of these, I&apos;m exploring distributed workflows and agent-based
            systems — mostly by building small things and breaking them.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
