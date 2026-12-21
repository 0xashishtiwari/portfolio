"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { DATA } from "@/data/resume";
import Reveal from "@/components/reveal";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none";

export default function ContactSection() {
  const reduceMotion = useReducedMotion();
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
      <Reveal>
        <div className="soft-card relative overflow-hidden rounded-[28px] p-6 transition-[border-color,box-shadow] duration-300 hover:border-accent-solid/25 hover:shadow-[0_2px_4px_rgba(28,25,23,0.05),0_24px_48px_-24px_rgba(15,23,42,0.18)] motion-reduce:transition-none sm:p-9">
          {/* Soft violet glow rising from the bottom edge of the card */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-44"
            style={{
              background:
                "radial-gradient(ellipse 80% 130% at 50% 120%, color-mix(in srgb, var(--accent-solid) 20%, transparent), color-mix(in srgb, var(--accent-solid) 7%, transparent) 45%, transparent 75%)",
            }}
          />
          <div className="relative">
          <h2
            id="contact-heading"
            className="max-w-md font-display text-[clamp(1.5rem,3vw,1.875rem)] font-bold leading-[1.2] tracking-tight text-foreground"
          >
            Have something interesting to build?
          </h2>
          <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
            I&apos;m always up for building interesting things, solving
            challenging problems, and meeting people who enjoy creating.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-3.5 gap-y-3 border-t border-border pt-6">
            <a
              href={`mailto:${DATA.contact.email}`}
              className={`link-underline break-all font-display text-[clamp(1.15rem,3vw,1.375rem)] font-semibold leading-tight tracking-tight text-foreground transition-colors hover:text-accent-solid ${focusRing}`}
            >
              {DATA.contact.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label={copied ? "Email copied" : "Copy email address"}
              title={copied ? "Copied!" : "Copy email"}
              className={`flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-[color,transform,border-color,background-color] duration-200 active:scale-90 ${focusRing} ${
                copied
                  ? "border-accent-solid/50 bg-secondary/70 text-accent-solid"
                  : "border-border bg-background text-muted-foreground hover:border-accent-solid/40 hover:text-accent-solid"
              }`}
            >
              <motion.span
                key={copied ? "check" : "copy"}
                initial={
                  reduceMotion
                    ? false
                    : { scale: 0.5, opacity: 0, rotate: -30 }
                }
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="inline-flex"
              >
                {copied ? (
                  <Check className="size-4" aria-hidden />
                ) : (
                  <Copy className="size-4" aria-hidden />
                )}
              </motion.span>
            </button>
          </div>

          <p aria-live="polite" className="sr-only">
            {copied ? "Email address copied to clipboard" : ""}
          </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
