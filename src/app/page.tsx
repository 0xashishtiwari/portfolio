import Image from "next/image";
import Link from "next/link";
import { allPosts } from "content-collections";
import {
  ArrowUpRight,
  Boxes,
  BrainCircuit,
  Braces,
  Database,
  FileText,
  Mail,
  MonitorSmartphone,
  Server,
  Terminal,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import SectionHeading from "@/components/section-heading";
import Reveal from "@/components/reveal";
import SectionDivider from "@/components/section-divider";
import CurrentlySection from "@/components/section/currently-section";
import ProjectsSection from "@/components/section/projects-section";
import ContactSection from "@/components/section/contact-section";
import CodingActivity from "@/components/coding-activity";

const SKILL_GROUP_ICONS: Record<string, LucideIcon> = {
  Languages: Braces,
  Frontend: MonitorSmartphone,
  Backend: Server,
  "Databases & Caching": Database,
  "Infrastructure & Systems": Boxes,
  "AI & LLM": BrainCircuit,
  Tools: Wrench,
};

function latestPosts() {
  return [...allPosts]
    .sort((a, b) => (new Date(a.publishedAt) > new Date(b.publishedAt) ? -1 : 1))
    .slice(0, 3);
}

const socialLinkClass =
  "link-underline group inline-flex items-center gap-1.5 text-[15px] font-medium text-muted-foreground transition-[color,transform] hover:text-accent-solid active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none";

const socialIconClass =
  "transition-transform duration-200 ease-out group-hover:-translate-y-px motion-reduce:transition-none motion-reduce:group-hover:translate-y-0";

export default function Page() {
  const posts = latestPosts();
  const GitHubIcon = DATA.contact.social.GitHub.icon;
  const LinkedInIcon = DATA.contact.social.LinkedIn.icon;
  const XIcon = DATA.contact.social.X.icon;
  // Handles derived from the URLs in DATA, so they stay in sync with resume.tsx
  const githubHandle = `@${DATA.contact.social.GitHub.url.split("/").pop()}`;
  const xHandle = `@${DATA.contact.social.X.url.split("/").pop()}`;
  const linkedinHandle = `in/${DATA.contact.social.LinkedIn.url.split("/in/").pop()}`;

  return (
    <main className="flex flex-col gap-10 pb-16 sm:gap-12">
      {/* ── Introduction ─────────────────────────────────── */}
      <section id="intro" className="pt-6 sm:pt-9" aria-label="Introduction">
        <Reveal>
          <div className="flex flex-col items-start gap-4 min-[420px]:flex-row min-[420px]:items-center sm:gap-5">
            <div className="group relative size-20 shrink-0 overflow-hidden rounded-full ring-1 ring-border">
              <Image
                src={DATA.avatarUrl}
                alt={DATA.name}
                fill
                sizes="80px"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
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
        </Reveal>

        <Reveal delay={0.08}>
          <p className="mt-6 max-w-xl text-[clamp(1.0625rem,2vw,1.125rem)] leading-[1.6] text-muted-foreground">
            I build software, explore systems, and experiment with ideas. I enjoy
            working across backend engineering, developer tools, distributed
            workflows, and AI-powered applications.
          </p>
        </Reveal>

        <Reveal delay={0.16}>
          {/* Icons with handles — personal, not just platform names */}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={DATA.contact.social.GitHub.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`GitHub ${githubHandle}`}
              className={socialLinkClass}
            >
              <GitHubIcon className={`size-4 ${socialIconClass}`} aria-hidden />
              {githubHandle}
            </a>
            <a
              href={DATA.contact.social.LinkedIn.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn ${linkedinHandle}`}
              className={socialLinkClass}
            >
              <LinkedInIcon className={`size-4 ${socialIconClass}`} aria-hidden />
              {linkedinHandle}
            </a>
            <a
              href={DATA.contact.social.X.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`X ${xHandle}`}
              className={socialLinkClass}
            >
              <XIcon className={`size-[15px] ${socialIconClass}`} aria-hidden />
              {xHandle}
            </a>
            <a
              href={`mailto:${DATA.contact.email}`}
              aria-label={`Email ${DATA.contact.email}`}
              className={socialLinkClass}
            >
              <Mail className={`size-4 ${socialIconClass}`} aria-hidden />
              Email
            </a>
            <a
              href={DATA.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume"
              className={socialLinkClass}
            >
              <FileText className={`size-4 ${socialIconClass}`} aria-hidden />
              Resume
            </a>
          </div>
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
            {DATA.skillGroups.map((group) => {
              const GroupIcon = SKILL_GROUP_ICONS[group.label] ?? Wrench;
              return (
                <p key={group.label} className="group flex items-start gap-2">
                  <GroupIcon
                    className="mt-1 size-4 shrink-0 text-muted-foreground transition-all duration-200 group-hover:-translate-y-px group-hover:text-accent-solid motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                    aria-hidden
                  />
                  <span>
                    <span className="font-medium text-foreground">
                      {group.label}
                    </span>
                    <span className="text-muted-foreground">
                      {" "}
                      — {group.items.join(", ")}
                    </span>
                  </span>
                </p>
              );
            })}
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
              <div
                key={edu.school}
                className="flex flex-col gap-1.5 min-[420px]:flex-row min-[420px]:items-start min-[420px]:justify-between min-[420px]:gap-3"
              >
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
                <p className="shrink-0 pt-0.5 text-base font-medium tabular-nums text-muted-foreground min-[420px]:text-right">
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
          <CodingActivity />

          {/* GitHub is already linked from the activity card above —
              this row is just the other two, keeping it to one slim line
              instead of another grid of profile cards. */}
          <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-muted-foreground">
            <span className="text-sm">Also coding on</span>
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
                    <span className="font-normal text-muted-foreground/80">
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
        </section>
      </Reveal>

      <SectionDivider />

      {/* ── Contact ──────────────────────────────────────── */}
      <ContactSection />
    </main>
  );
}
