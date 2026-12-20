import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";
import SectionHeading from "@/components/section-heading";
import Reveal from "@/components/reveal";

type ProjectRowData = {
  title: string;
  description: string;
  year?: string;
  technologies: readonly string[];
  highlights: readonly string[];
  liveUrl?: string;
  githubUrl?: string;
  href: string;
};

const rows: ProjectRowData[] = [
  ...DATA.featuredProjects.map((p) => ({
    title: p.title,
    description: p.description,
    year: p.year,
    technologies: p.technologies,
    highlights: p.highlights,
    liveUrl: p.liveUrl,
    githubUrl: p.githubUrl,
    href: p.liveUrl,
  })),
  ...DATA.archivedProjects.map((p) => ({
    title: p.title,
    description: p.description,
    year: "year" in p ? p.year : undefined,
    technologies: p.technologies,
    highlights: p.highlights,
    liveUrl: "liveUrl" in p ? p.liveUrl : undefined,
    githubUrl: "githubUrl" in p ? p.githubUrl : undefined,
    href:
      "liveUrl" in p && p.liveUrl
        ? p.liveUrl
        : "githubUrl" in p
          ? p.githubUrl
          : "#",
  })),
];

const liveLinkClass =
  "link-underline inline-flex items-center gap-1 font-semibold text-accent-solid transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const githubLinkClass =
  "link-underline inline-flex items-center gap-1 font-medium text-muted-foreground transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <SectionHeading title="Projects" />
      <h2 id="projects-heading" className="sr-only">
        Projects
      </h2>
      <Reveal className="mt-[22px]">
        <ul className="flex flex-col gap-10 sm:gap-11">
          {rows.map((project) => (
            <li key={project.title} className="group">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[clamp(1.1875rem,2.5vw,1.3125rem)] font-semibold leading-snug tracking-tight text-foreground">
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-4 transition-colors hover:underline hover:decoration-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {project.title}
                  </a>
                </h3>
                <span className="flex shrink-0 items-center gap-1.5 text-base font-medium tabular-nums text-muted-foreground">
                  {project.year}
                  <ArrowUpRight
                    className="size-3.5 text-accent-solid opacity-0 transition-all duration-150 group-hover:translate-x-px group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                    aria-hidden
                  />
                </span>
              </div>

              <p className="mt-1.5 max-w-xl text-base leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              <ul className="mt-3.5 max-w-xl space-y-3">
                {project.highlights.map((h) => (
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
                {project.technologies.join(" · ")}
              </p>

              {(project.liveUrl || project.githubUrl) && (
                <p className="mt-3.5 flex flex-wrap gap-x-5 gap-y-2 text-base">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={liveLinkClass}
                    >
                      Live demo
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={githubLinkClass}
                    >
                      GitHub
                      <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  )}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
