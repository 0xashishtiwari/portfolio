import Link from "next/link";
import { allPosts } from "content-collections";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Container,
  Database,
  Earth,
  Gauge,
  GitBranch,
  Leaf,
  ListOrdered,
  Network,
  Package,
  Rabbit,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Triangle,
  Waves,
  Workflow,
  Zap,
} from "lucide-react";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import { Cplusplus } from "@/components/ui/svgs/cplusplus";
import { Docker } from "@/components/ui/svgs/docker";
import { Javascript } from "@/components/ui/svgs/javascript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import SectionHeading from "@/components/section-heading";
import Reveal from "@/components/reveal";
import SideNote from "@/components/side-note";
import DottedWorldMap from "@/components/dotted-world-map";
import CurrentlySection from "@/components/section/currently-section";
import ProjectsSection from "@/components/section/projects-section";
import SocialsSection from "@/components/section/socials-section";
import BookshelfSection from "@/components/section/bookshelf-section";
import CodingActivity from "@/components/coding-activity";

function latestPosts() {
  return [...allPosts]
    .sort((a, b) => (new Date(a.publishedAt) > new Date(b.publishedAt) ? -1 : 1))
    .slice(0, 3);
}

/* Grayscale tech glyphs for stack chips (brand SVGs + lucide fallbacks). */
const mono = "size-[18px] text-neutral-500 dark:text-neutral-400";
const SKILL_ICONS: Record<string, React.ReactNode> = {
  "C++": <Cplusplus className="size-[18px] opacity-80 grayscale" aria-hidden />,
  JavaScript: <Javascript className="size-[18px] opacity-80 grayscale" aria-hidden />,
  TypeScript: <Icons.typescript className={mono} aria-hidden />,
  React: <Icons.react className={mono} aria-hidden />,
  "Next.js": <Icons.nextjs className={mono} aria-hidden />,
  "Tailwind CSS": <Icons.tailwindcss className={mono} aria-hidden />,
  "Node.js": <Nodejs className="size-[18px] opacity-80 grayscale" aria-hidden />,
  "Express.js": <Server className={mono} aria-hidden />,
  "REST APIs": <ArrowLeftRight className={mono} aria-hidden />,
  Authentication: <ShieldCheck className={mono} aria-hidden />,
  Microservices: <Network className={mono} aria-hidden />,
  PostgreSQL: <Postgresql className="size-[18px] opacity-80 grayscale" aria-hidden />,
  MongoDB: <Leaf className={mono} aria-hidden />,
  Prisma: <Triangle className={mono} aria-hidden />,
  Redis: <Database className={mono} aria-hidden />,
  Docker: <Docker className="size-[20px] opacity-80 grayscale" aria-hidden />,
  Dockerode: <Container className={mono} aria-hidden />,
  BullMQ: <ListOrdered className={mono} aria-hidden />,
  WebSockets: <Waves className={mono} aria-hidden />,
  LangGraph: <Workflow className={mono} aria-hidden />,
  Groq: <Zap className={mono} aria-hidden />,
  Gemini: <Sparkles className={mono} aria-hidden />,
  "AI Agent Workflows": <Bot className={mono} aria-hidden />,
  Git: <GitBranch className={mono} aria-hidden />,
  GitHub: <Icons.github className={mono} aria-hidden />,
  Turborepo: <Gauge className={mono} aria-hidden />,
  Bun: <Rabbit className={mono} aria-hidden />,
  pnpm: <Package className={mono} aria-hidden />,
};


export default function Page() {
  const posts = latestPosts();
  const edu = DATA.education[0];

  return (
    <main className="flex flex-col">
      {/* ── Hero ─────────────────────────────────────────── */}
      <div id="hero" className="relative scroll-mt-24 overflow-hidden bg-background">
        <DottedWorldMap className="absolute inset-x-0 top-0 h-[248px] sm:h-[272px]" />
        <section aria-label="Introduction" className="relative z-10 px-6 pt-[176px] pb-10 sm:pt-[196px]">
          <Reveal>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <h1 className="flex items-center gap-1.5 font-serif text-[27px] leading-none font-normal tracking-[0.01em] text-foreground sm:text-[29px]">
                {DATA.name}
                <span
                  aria-hidden
                  className="hero-wave inline-block text-[19px] leading-none select-none"
                >
                  ✌️
                </span>
              </h1>
              <span
                aria-hidden
                className="hidden size-2 rounded-full bg-neutral-300 max-sm:hidden dark:bg-neutral-600"
              />
              <a
                href={DATA.locationLink}
                target="_blank"
                rel="noopener noreferrer"
                className="font-inter group flex items-center gap-1.5 text-[15px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20"
              >
                <Earth
                  aria-hidden
                  className="size-[18px] shrink-0 text-emerald-600 transition-transform duration-300 ease-out group-hover:scale-110 group-hover:rotate-12 motion-reduce:transition-none motion-reduce:group-hover:scale-100 dark:text-emerald-400"
                />
                {DATA.location}
              </a>
            </div>

            <p className="font-inter mt-3.5 text-[20px] leading-[1.3] font-semibold tracking-tight text-balance text-foreground sm:text-[21px]">
              I build software{" "}
              <span aria-hidden className="text-[0.92em] select-none">
                🖥️
              </span>{" "}
              that solves real problems.
            </p>
            <p className="font-inter mt-2 text-[15px] leading-[1.55] text-muted-foreground">
              CS undergrad, backend tinkerer. I like the unglamorous parts —
              APIs, databases, queues — and I learn by shipping things like a
              browser-based Docker IDE and an AI meme engine, then fixing
              whatever breaks along the way.
            </p>
          </Reveal>
        </section>
      </div>

      {/* ── Currently ────────────────────────────────────── */}
      <Reveal>
        <CurrentlySection />
      </Reveal>

      {/* ── Work ─────────────────────────────────────────── */}
      <Reveal>
        <ProjectsSection />
      </Reveal>

      {/* ── Education ────────────────────────────────────── */}
      <Reveal>
        <section
          id="education"
          className="relative scroll-mt-24 border-t border-dashed border-border pt-6"
          aria-labelledby="education-heading"
        >
          <SideNote text="Where I studied" />
          <SectionHeading title="Education" id="education-heading" />
          <div className="flex flex-col gap-6 px-6 py-4">
            <div className="flex items-start gap-3">
              <span
                aria-hidden
                className="flex size-10 shrink-0 items-center justify-center rounded-md border border-dashed border-border bg-muted font-mono text-xs font-semibold text-muted-foreground"
              >
                OI
              </span>
              <div className="min-w-0 flex-1">
                <a
                  href={edu.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-foreground underline decoration-dashed underline-offset-4 transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {edu.school}
                </a>
                <p className="mt-0.5 text-sm text-foreground">{edu.degree}</p>
                <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
                  <span>
                    {edu.start}–{edu.end}
                  </span>
                  <span aria-hidden>·</span>
                  <span>Bhopal, India</span>
                  <span className="inline-flex items-center rounded-md border border-dashed border-border px-1.5 py-0.5 text-[10px] tracking-wide">
                    CGPA {edu.cgpa}
                  </span>
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-foreground">
                Achievements
              </h3>
              <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground">
                {DATA.achievements.map((item) => (
                  <li key={item.title}>
                    <span className="text-foreground">{item.title}.</span>{" "}
                    {item.detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Socials ──────────────────────────────────────── */}
      <Reveal>
        <SocialsSection />
      </Reveal>

      {/* ── Stack ────────────────────────────────────────── */}
      <Reveal>
        <section
          id="stack"
          className="relative scroll-mt-24 border-t border-dashed border-border pt-6"
          aria-labelledby="stack-heading"
        >
          <SideNote text="The tools I reach for every day" />
          <SectionHeading title="Stack" id="stack-heading" />
          <div className="mt-2">
            {DATA.skillGroups.map((group, i) => (
              <div
                key={group.label}
                className="grid gap-x-6 gap-y-3 border-b border-border/70 px-6 py-5 last:border-b-0 sm:grid-cols-[168px_1fr] sm:items-start"
              >
                <h3 className="flex items-start gap-2.5 pt-1.5 font-mono text-[13px] leading-relaxed font-normal text-muted-foreground">
                  <span aria-hidden className="shrink-0 tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{group.label}</span>
                </h3>
                <ul className="flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <li key={item}>
                      <span className="inline-flex items-center gap-2 rounded-[10px] border border-dashed border-border px-3.5 py-2 text-sm font-medium text-foreground/85 transition-colors hover:border-foreground/30 hover:text-foreground">
                        <span aria-hidden className="inline-flex shrink-0">
                          {SKILL_ICONS[item]}
                        </span>
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* ── About ────────────────────────────────────────── */}
      <Reveal>
        <section
          id="about"
          className="relative scroll-mt-24 border-t border-dashed border-border pt-6"
          aria-labelledby="about-heading"
        >
          <SectionHeading title="Hello there !" id="about-heading" />
          <ul className="max-w-[640px] list-disc space-y-2.5 px-6 py-4 pl-11 text-sm leading-relaxed text-muted-foreground">
            <li>
              I&apos;m Ashish — a CS undergraduate at OIST Bhopal who likes
              taking products from a rough idea to the APIs, data models, and
              interfaces people actually touch.
            </li>
            <li>
              Most of my learning happens by building: shipping backends,
              wiring up queues and containers, then breaking things until the
              system makes sense.
            </li>
            <li>
              Lately I&apos;ve been deep in AI-powered apps — multi-provider
              LLM pipelines and agent workflows — using AI where it adds real
              value instead of forcing it everywhere.
            </li>
            <li>
              Outside of projects, I&apos;m usually on LeetCode, poking at new
              tools, or turning a half-formed idea into the next build.
            </li>
          </ul>
        </section>
      </Reveal>

      {/* ── Writing ──────────────────────────────────────── */}
      {posts.length > 0 && (
        <Reveal>
          <section
            id="writing"
            className="relative scroll-mt-24 border-t border-dashed border-border pt-6"
            aria-labelledby="writing-heading"
          >
            <SectionHeading
              id="writing-heading"
              title="Writing"
              right={
                <Link
                  href="/blog"
                  className="text-sm font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  All posts
                </Link>
              }
            />
            <ul className="flex flex-col gap-1 px-4 pt-3 pb-4 sm:px-6">
              {posts.map((post, i) => {
                const slug = post._meta.path.replace(/\.mdx$/, "");
                return (
                  <li key={slug}>
                    <Link
                      href={`/blog/${slug}`}
                      className="group flex min-h-11 items-center gap-3 rounded-sm px-3 py-2 transition-colors hover:bg-muted/60 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/20 motion-reduce:transition-none"
                    >
                      <span
                        aria-hidden
                        className="w-6 shrink-0 font-mono text-xs text-muted-foreground/60 tabular-nums transition-colors group-hover:text-accent-solid"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground transition-colors group-hover:text-accent-solid">
                        {post.title}
                      </span>
                      <span className="shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                        {post.publishedAt}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 shrink-0 text-muted-foreground/30 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-solid motion-reduce:transition-none"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </Reveal>
      )}

      {/* ── Activity ─────────────────────────────────────── */}
      <Reveal>
        <section
          id="coding"
          className="relative scroll-mt-24 border-t border-dashed border-border pt-6"
          aria-labelledby="coding-heading"
        >
          <SideNote text="Proof I showed up and shipped" />
          <SectionHeading title="Activity" id="coding-heading" />
          <div className="px-6 pt-2 pb-4">
            <h3 className="text-sm font-medium text-foreground">GitHub</h3>
            <CodingActivity />
            <p className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span>Also coding on</span>
              {DATA.profiles
                .filter((profile) => profile.label !== "GitHub")
                .map((profile) => {
                  const ProfileIcon =
                    profile.label === "LeetCode" ? Icons.leetcode : Terminal;
                  return (
                    <a
                      key={profile.label}
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${profile.label} ${profile.handle}`}
                      className="group inline-flex items-center gap-1.5 font-medium transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                    >
                      <ProfileIcon
                        className="size-4 transition-transform duration-200 ease-out group-hover:-translate-y-px motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                        aria-hidden
                      />
                      {profile.label}
                      <span className="font-mono text-xs font-normal text-muted-foreground/80">
                        {profile.handle}
                      </span>
                      <ArrowUpRight
                        className="size-3.5 text-accent-solid opacity-0 transition-all duration-150 group-hover:translate-x-px group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                        aria-hidden
                      />
                    </a>
                  );
                })}
            </p>
          </div>
        </section>
      </Reveal>

      {/* ── Bookshelf ────────────────────────────────────── */}
      <Reveal>
        <BookshelfSection />
      </Reveal>
    </main>
  );
}
