import { ArrowUpRight, Github } from "lucide-react";
import { DATA } from "@/data/resume";
import SectionHeading from "@/components/section-heading";
import SideNote from "@/components/side-note";

export default function CurrentlySection() {
  return (
    <section id="currently" className="relative scroll-mt-24" aria-labelledby="currently-heading">
      <SideNote text="What I'm shipping right now" />
      <div className="border-t border-dashed border-border pt-6">
        <SectionHeading title="Currently" id="currently-heading" />
        <div className="flex flex-col gap-10 px-6 py-5">
          {DATA.featuredProjects.map((entry) => (
            <article key={entry.title} className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-md border border-dashed border-border bg-muted font-mono text-xs font-semibold text-muted-foreground"
                >
                  {entry.title.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase()}
                </span>
                <div className="min-w-0 flex-1">
                  <a
                    href={entry.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-foreground underline decoration-dashed underline-offset-4 transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {entry.title}
                  </a>
                  <p className="mt-0.5 text-sm text-foreground">
                    {entry.category}
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
                    <span>{entry.year}</span>
                    <span aria-hidden>·</span>
                    <span>{DATA.location}</span>
                    <span className="inline-flex items-center rounded-md border border-dashed border-border px-1.5 py-0.5 text-[10px] tracking-wide">
                      Building in public
                    </span>
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {entry.description}
              </p>

              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                {entry.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-2">
                {entry.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-border px-3 py-1 text-sm text-muted-foreground"
                  >
                    <span className="font-medium text-foreground">
                      {tech}
                    </span>
                  </span>
                ))}
                <a
                  href={entry.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  Live
                  <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
                <a
                  href={entry.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                >
                  <Github className="size-3.5" aria-hidden />
                  GitHub
                </a>
              </div>
            </article>
          ))}

          <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
            Outside of these, I&apos;m exploring distributed workflows and
            agent-based systems — mostly by building small things and breaking
            them.
          </p>
        </div>
      </div>
    </section>
  );
}
