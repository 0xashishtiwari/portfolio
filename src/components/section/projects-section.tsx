"use client";

import { useState } from "react";
import { ArrowUpRight, Briefcase, Github } from "lucide-react";
import { DATA } from "@/data/resume";
import SectionHeading from "@/components/section-heading";
import SideNote from "@/components/side-note";
import { cn } from "@/lib/utils";

type Row = {
  title: string;
  description: string;
  liveUrl?: string;
  githubUrl?: string;
};

const groups: { label: string; rows: Row[] }[] = (() => {
  const byYear = new Map<string, Row[]>();
  const rest: Row[] = [];

  for (const p of DATA.archivedProjects) {
    const row: Row = {
      title: p.title,
      description: p.description,
      liveUrl: "liveUrl" in p ? p.liveUrl : undefined,
      githubUrl: "githubUrl" in p ? p.githubUrl : undefined,
    };
    const year = "year" in p ? p.year : undefined;
    if (year) {
      byYear.set(year, [...(byYear.get(year) ?? []), row]);
    } else {
      rest.push(row);
    }
  }

  const sorted = [...byYear.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([label, rows]) => ({ label, rows }));
  if (rest.length > 0) sorted.push({ label: "More", rows: rest });
  return sorted;
})();

function YearGroup({
  label,
  rows,
  defaultOpen,
}: {
  label: string;
  rows: Row[];
  defaultOpen: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `work-${label.toLowerCase()}`;

  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        className="group mb-1 flex min-h-10 cursor-pointer items-center gap-1.5 rounded-sm px-1 py-1 select-none focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/40"
      >
        <Briefcase
          aria-hidden
          className={cn(
            "-my-1 size-9 shrink-0 -rotate-6 text-muted-foreground transition-transform duration-200 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:-rotate-12 motion-reduce:rotate-0 motion-reduce:transition-none",
            !open && "rotate-0 opacity-60"
          )}
        />
        <span className="relative isolate -rotate-2 px-2.5 py-1 font-serif text-xl leading-none text-foreground italic transition-transform duration-200 motion-safe:group-hover:rotate-0 motion-reduce:rotate-0 motion-reduce:transition-none">
          <span
            aria-hidden
            className="torn-paper absolute inset-0 -z-10 bg-muted"
          />
          <span
            aria-hidden
            className="torn-paper absolute inset-0 -z-10 opacity-[0.08]"
            style={{
              backgroundImage:
                "radial-gradient(var(--foreground) 0.45px, transparent 0.65px)",
              backgroundSize: "3px 3px",
            }}
          />
          {label}
        </span>
      </button>

      <div
        id={panelId}
        aria-hidden={!open}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        )}
      >
        <ul className="ml-2 min-h-0 overflow-hidden">
          {rows.map((project) => {
            const href = project.liveUrl ?? project.githubUrl ?? "#";
            return (
              <li key={project.title} className="relative">
                <div className="flex min-h-11 items-center gap-2 rounded-sm px-3 py-2 transition-colors hover:bg-muted/60 motion-reduce:transition-none">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-w-0 flex-1 items-center gap-2 rounded-sm focus-visible:ring-1 focus-visible:ring-foreground/20 focus-visible:outline-none"
                  >
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">
                      <span className="font-medium text-foreground transition-colors group-hover:text-accent-solid">
                        {project.title}
                      </span>
                      <span className="ml-2 hidden font-normal text-muted-foreground min-[480px]:inline md:ml-4">
                        {project.description}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className="inline-flex shrink-0 text-muted-foreground/30 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-solid motion-reduce:transition-none"
                    >
                      <ArrowUpRight className="size-4" />
                    </span>
                  </a>
                  <div className="flex shrink-0 items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} on GitHub (opens in a new tab)`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                      >
                        <Github className="size-3.5" aria-hidden />
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} live site (opens in a new tab)`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                      >
                        Live
                        <ArrowUpRight className="size-3.5" aria-hidden />
                      </a>
                    )}
                  </div>
                </div>
                <p className="px-3 pb-2 text-sm text-muted-foreground min-[480px]:hidden">
                  {project.description}
                </p>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="relative scroll-mt-24" aria-labelledby="projects-heading">
      <SideNote text="Stuff I built along the way" />
      <div className="border-t border-dashed border-border pt-6">
        <SectionHeading title="Work" id="projects-heading" className="mb-3" />
        <div className="flex flex-col gap-5 px-4 sm:px-6">
          {groups.map((group) => (
            <YearGroup
              key={group.label}
              label={group.label}
              rows={group.rows}
              defaultOpen
            />
          ))}
        </div>
      </div>
    </section>
  );
}
