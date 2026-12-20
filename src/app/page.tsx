import Image from "next/image";
import Link from "next/link";
import { allPosts } from "content-collections";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";
import SectionHeading from "@/components/section-heading";
import Reveal from "@/components/reveal";
import SectionDivider from "@/components/section-divider";
import CurrentlySection from "@/components/section/currently-section";
import ProjectsSection from "@/components/section/projects-section";
import ContactSection from "@/components/section/contact-section";

const inlineLink =
  "link-underline transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

function latestPosts() {
  return [...allPosts]
    .sort((a, b) => (new Date(a.publishedAt) > new Date(b.publishedAt) ? -1 : 1))
    .slice(0, 3);
}

export default function Page() {
  const posts = latestPosts();

  return (
    <main className="flex flex-col gap-6 pb-16 sm:gap-7">
      {/* ── Introduction ─────────────────────────────────── */}
      <section id="intro" className="pt-6 sm:pt-9" aria-label="Introduction">
        <Reveal>
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-full ring-1 ring-border">
              <Image
                src={DATA.avatarUrl}
                alt={DATA.name}
                fill
                sizes="80px"
                className="object-cover"
                priority
              />
            </div>
            <div className="min-w-0">
              <h1 className="text-[clamp(1.75rem,4.5vw,2.25rem)] leading-[1.15] tracking-tight text-foreground [font-weight:650]">
                {DATA.name}
              </h1>
              <p className="mt-1.5 text-[clamp(1rem,1.5vw,1.125rem)] font-medium leading-[1.5] text-muted-foreground">
                Computer Science undergraduate · Full Stack Developer · India
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-xl text-[clamp(1.0625rem,2vw,1.125rem)] leading-[1.6] text-muted-foreground">
            I build software, explore systems, and experiment with ideas. I enjoy
            working across backend engineering, developer tools, distributed
            workflows, and AI-powered applications.
          </p>

          <p className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-base font-medium text-muted-foreground">
            <a href={`mailto:${DATA.contact.email}`} className={inlineLink}>
              Email
            </a>
            <span aria-hidden>·</span>
            <a
              href={DATA.contact.social.GitHub.url}
              target="_blank"
              rel="noopener noreferrer"
              className={inlineLink}
            >
              GitHub
            </a>
            <span aria-hidden>·</span>
            <a
              href={DATA.contact.social.LinkedIn.url}
              target="_blank"
              rel="noopener noreferrer"
              className={inlineLink}
            >
              LinkedIn
            </a>
            <span aria-hidden>·</span>
            <a
              href={DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={inlineLink}
            >
              Resume
            </a>
          </p>
        </Reveal>
      </section>

      <SectionDivider />

      {/* ── Currently ────────────────────────────────────── */}
      <CurrentlySection />

      <SectionDivider />

      {/* ── Projects ─────────────────────────────────────── */}
      <ProjectsSection />

      <SectionDivider />

      {/* ── About ────────────────────────────────────────── */}
      <Reveal>
        <section id="about" aria-labelledby="about-heading">
          <SectionHeading title="About" className="text-[26px]" />
          <h2 id="about-heading" className="sr-only">
            About
          </h2>
          <div className="mt-6 max-w-[740px] space-y-[18px] text-[clamp(1.0625rem,2vw,1.125rem)] leading-[1.7] text-muted-foreground">
            <p>
              I&apos;m a Computer Science undergraduate at the Oriental Institute of
              Science and Technology, Bhopal, with a strong interest in backend
              engineering and building software that solves real problems.
            </p>
            <p>
              I enjoy working with APIs, databases, distributed workflows, and
              developer tools. Most of my learning happens through building things
              from scratch, understanding how systems work under the hood, and
              figuring out how to make them better.
            </p>
            <p>
              Recently, I&apos;ve been exploring AI-powered applications, working
              with LLMs, multi-provider pipelines, and agent-based workflows.
              I&apos;m particularly interested in using AI where it adds real
              value, rather than forcing it into everything.
            </p>
            <p>
              Outside of building projects, I spend time solving problems on
              LeetCode, exploring new technologies, and experimenting with ideas
              that might turn into something interesting.
            </p>
          </div>
        </section>
      </Reveal>

      <SectionDivider />

      {/* ── Technical interests ──────────────────────────── */}
      <Reveal>
        <section id="interests" aria-labelledby="interests-heading">
          <SectionHeading title="Technical interests" />
          <h2 id="interests-heading" className="sr-only">
            Technical interests
          </h2>
          <div className="mt-6 space-y-5 text-base leading-relaxed">
            {DATA.skillGroups.map((group) => (
              <p key={group.label}>
                <span className="font-medium text-foreground">{group.label}</span>
                <span className="text-muted-foreground"> — {group.items.join(", ")}</span>
              </p>
            ))}
          </div>
        </section>
      </Reveal>

      <SectionDivider />

      {/* ── Education ────────────────────────────────────── */}
      <Reveal>
        <section id="education" aria-labelledby="education-heading">
          <SectionHeading title="Education" />
          <h2 id="education-heading" className="sr-only">
            Education
          </h2>
          <div className="mt-6">
            {DATA.education.map((edu) => (
              <div key={edu.school} className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    <a
                      href={edu.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {edu.school}
                    </a>
                  </h3>
                  <p className="mt-1 text-base text-muted-foreground">
                    {edu.degree} · CGPA {edu.cgpa}
                  </p>
                </div>
                <p className="shrink-0 pt-0.5 text-right text-base font-medium tabular-nums text-muted-foreground">
                  {edu.start} – {edu.end}
                </p>
              </div>
            ))}

            <ul className="mt-6 space-y-2 text-base leading-relaxed text-muted-foreground">
              {DATA.achievements.map((item) => (
                <li key={item.title}>
                  <span className="font-medium text-foreground">{item.title}.</span>{" "}
                  {item.detail}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* ── Writing ──────────────────────────────────────── */}
      {posts.length > 0 && (
        <>
          <SectionDivider />
          <Reveal>
            <section id="writing" aria-labelledby="writing-heading">
            <SectionHeading
              title="Writing"
              right={
                <Link
                  href="/blog"
                  className="text-base font-medium text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  All posts
                </Link>
              }
            />
            <h2 id="writing-heading" className="sr-only">
              Writing
            </h2>
            <ul className="mt-6 flex flex-col gap-5">
              {posts.map((post, i) => {
                const slug = post._meta.path.replace(/\.mdx$/, "");
                return (
                  <li key={slug}>
                    <Link
                      href={`/blog/${slug}`}
                      className="group -mx-2 flex items-baseline justify-between gap-4 rounded-sm px-2 py-1.5 transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                    >
                      <span className="flex min-w-0 items-baseline gap-3">
                        <span
                          aria-hidden
                          className="w-7 shrink-0 text-sm font-medium tabular-nums text-muted-foreground/60 transition-colors group-hover:text-accent-solid"
                        >
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 text-[17px] font-medium text-foreground transition-colors group-hover:text-accent-solid">
                          {post.title}
                        </span>
                        <ArrowUpRight
                          className="size-4 shrink-0 translate-y-0.5 text-accent-solid opacity-0 transition-all duration-150 group-hover:translate-x-0.5 group-hover:opacity-100 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                          aria-hidden
                        />
                      </span>
                      <span className="shrink-0 text-base font-medium tabular-nums text-muted-foreground">
                        {post.publishedAt}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            </section>
          </Reveal>
        </>
      )}

      <SectionDivider />

      {/* ── Coding ───────────────────────────────────────── */}
      <Reveal>
        <section id="coding" aria-labelledby="coding-heading">
          <SectionHeading title="Coding" />
          <h2 id="coding-heading" className="sr-only">
            Coding
          </h2>
          <ul className="mt-6 grid max-w-[620px] gap-5 sm:grid-cols-3 sm:gap-6">
            {DATA.profiles.map((profile) => (
              <li key={profile.label}>
                <a
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${profile.label} ${profile.handle}`}
                  className="group block rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="flex items-center gap-1.5 font-display text-[19px] font-medium tracking-tight text-foreground transition-colors group-hover:text-accent-solid">
                    {profile.label}
                    <ArrowUpRight
                      className="size-3.5 translate-y-px text-muted-foreground/60 transition-all duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-solid motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                      aria-hidden
                    />
                  </span>
                  <span className="mt-1 block text-base text-muted-foreground">
                    {profile.handle}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </Reveal>

      <SectionDivider />

      {/* ── Contact ──────────────────────────────────────── */}
      <ContactSection />
    </main>
  );
}
