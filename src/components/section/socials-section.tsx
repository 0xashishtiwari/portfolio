import { Globe, Mail } from "lucide-react";
import { DATA } from "@/data/resume";
import SectionHeading from "@/components/section-heading";
import SideNote from "@/components/side-note";
import { cn } from "@/lib/utils";

const socials = [
  {
    label: "GitHub",
    handle: `@${DATA.contact.social.GitHub.url.split("/").pop()}`,
    href: DATA.contact.social.GitHub.url,
    Icon: DATA.contact.social.GitHub.icon,
    iconClass: "text-neutral-600 dark:text-neutral-300",
  },
  {
    label: "X (Twitter)",
    handle: `@${DATA.contact.social.X.url.split("/").pop()}`,
    href: DATA.contact.social.X.url,
    Icon: DATA.contact.social.X.icon,
    iconClass: "text-neutral-800 dark:text-neutral-100",
  },
  {
    label: "LinkedIn",
    handle: `in/${DATA.contact.social.LinkedIn.url.split("/in/").pop()}`,
    href: DATA.contact.social.LinkedIn.url,
    Icon: DATA.contact.social.LinkedIn.icon,
    iconClass: "text-[#0a66c2]",
  },
  {
    label: "LeetCode",
    handle:
      DATA.profiles.find((p) => p.label === "LeetCode")?.handle ??
      DATA.contact.social.LeetCode.url,
    href: DATA.contact.social.LeetCode.url,
    Icon: DATA.contact.social.LeetCode.icon,
    iconClass: "text-[#ffa116]",
  },
  {
    label: "Email",
    handle: DATA.contact.email,
    href: `mailto:${DATA.contact.email}`,
    Icon: Mail,
    iconClass: "text-neutral-600 dark:text-neutral-300",
    external: false,
  },
  {
    label: "Codolio",
    handle:
      DATA.profiles.find((p) => p.label === "Codolio")?.handle ?? "",
    href:
      DATA.profiles.find((p) => p.label === "Codolio")?.href ??
      DATA.contact.social.GitHub.url,
    Icon: Globe,
    iconClass: "text-neutral-600 dark:text-neutral-300",
  },
] as const;

export default function SocialsSection() {
  return (
    <section
      id="socials"
      className="relative scroll-mt-24"
      aria-labelledby="socials-heading"
    >
      <SideNote text="Where to find me online" />
      <div className="border-t border-dashed border-border pt-6">
        <SectionHeading title="Socials" id="socials-heading" />

        <ul className="relative mt-4 grid sm:grid-cols-2 sm:before:absolute sm:before:inset-y-0 sm:before:left-1/2 sm:before:w-px sm:before:bg-border/80">
          {socials.map((social, i) => {
            const external = !(
              "external" in social && social.external === false
            );
            const Icon = social.Icon;
            const isLastRow = i >= socials.length - 2;
            return (
              <li
                key={social.label}
                className={cn(
                  "border-b border-dashed border-border/70",
                  isLastRow && "sm:border-b-0",
                  i === socials.length - 1 && "max-sm:border-b-0"
                )}
              >
                <a
                  href={social.href}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={`${social.label} ${social.handle}`}
                  className="group flex items-center gap-3.5 px-6 py-3.5 transition-colors hover:bg-muted/40 focus-visible:ring-1 focus-visible:ring-foreground/25 focus-visible:outline-none motion-reduce:transition-none"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-border bg-background transition-colors group-hover:border-foreground/25">
                    <Icon
                      className={cn("size-[18px]", social.iconClass)}
                      aria-hidden
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {social.label}
                    </span>
                    <span className="mt-0.5 block truncate font-mono text-xs text-muted-foreground">
                      {social.handle}
                    </span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
