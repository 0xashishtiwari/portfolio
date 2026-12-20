"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { DATA } from "@/data/resume";
import SectionHeading from "@/components/section-heading";
import Reveal from "@/components/reveal";

const textLink =
  "link-underline inline-flex items-center gap-1 transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(DATA.contact.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = DATA.contact.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <section id="contact" aria-labelledby="contact-heading">
      <SectionHeading title="Get in touch" />
      <Reveal className="mt-6">
        <p className="max-w-xl text-[20px] leading-snug text-foreground">
          Have something interesting to build?
        </p>
        <p className="mt-2 text-base text-muted-foreground">
          I&apos;m always open to interesting ideas and conversations.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <a
            href={`mailto:${DATA.contact.email}`}
            className="link-underline text-[17px] font-medium tracking-tight text-foreground transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-lg"
          >
            {DATA.contact.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            aria-label={copied ? "Email copied" : "Copy email address"}
            className="link-underline cursor-pointer text-base text-muted-foreground transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
          <a
            href={DATA.contact.social.GitHub.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${textLink} text-base text-muted-foreground`}
          >
            GitHub
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
          <a
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`${textLink} text-base text-muted-foreground`}
          >
            LinkedIn
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        </div>
        <p aria-live="polite" className="sr-only">
          {copied ? "Email address copied to clipboard" : ""}
        </p>
      </Reveal>
    </section>
  );
}
