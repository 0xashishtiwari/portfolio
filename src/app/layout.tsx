import Link from "next/link";
import Navbar from "@/components/navbar";
import FooterClock from "@/components/footer-clock";
import OnekoCat from "@/components/oneko-cat";
import { ThemeProvider } from "@/components/theme-provider";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import { ArrowUp, Mail } from "lucide-react";
import "./globals.css";

// Body — DM Sans: warm, humanist, editorial at text sizes
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "700"],
  display: "swap",
});

// Headings — Manrope (variable, so weights like 650 render exactly)
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(DATA.url),

  title: {
    default: `${DATA.name} — ${DATA.role}`,
    template: `%s | ${DATA.name}`,
  },

  description: DATA.description,

  alternates: {
    types: {
      "application/rss+xml": `${DATA.url}/rss.xml`,
    },
  },

  openGraph: {
    title: `${DATA.name} — ${DATA.role}`,
    description: DATA.description,
    url: DATA.url,
    siteName: DATA.name,
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  twitter: {
    title: `${DATA.name} — ${DATA.role}`,
    description: DATA.description,
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const GitHubIcon = DATA.contact.social.GitHub.icon;
  const LinkedInIcon = DATA.contact.social.LinkedIn.icon;
  const XIcon = DATA.contact.social.X.icon;

  const footerSocialClass =
    "flex size-8 items-center justify-center rounded-full text-muted-foreground transition-[color,transform] duration-200 hover:-translate-y-0.5 hover:text-accent-solid active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none motion-reduce:hover:translate-y-0";

  const footerLinkClass =
    "link-underline transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "relative flex min-h-screen flex-col bg-background font-sans text-foreground antialiased",
          dmSans.variable,
          manrope.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          <OnekoCat />

          <div id="top" className="mx-auto w-full max-w-[800px] flex-1 px-5 sm:px-6">
            {children}
          </div>

          <footer className="border-t border-border">
            <div className="mx-auto w-full max-w-[800px] px-5 pt-8 pb-10 sm:px-6">
              <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-display text-[17px] font-semibold tracking-tight text-foreground">
                    {DATA.name}
                  </p>
                  <p className="mt-1 max-w-[280px] text-sm leading-relaxed text-muted-foreground">
                    {DATA.role} · {DATA.location}
                  </p>
                  <div className="mt-4 flex items-center gap-1">
                    <a
                      href={DATA.contact.social.GitHub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub"
                      title="GitHub"
                      className={footerSocialClass}
                    >
                      <GitHubIcon className="size-[18px]" aria-hidden />
                    </a>
                    <a
                      href={DATA.contact.social.LinkedIn.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      title="LinkedIn"
                      className={footerSocialClass}
                    >
                      <LinkedInIcon className="size-[18px]" aria-hidden />
                    </a>
                    <a
                      href={DATA.contact.social.X.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="X"
                      title="X"
                      className={footerSocialClass}
                    >
                      <XIcon className="size-4" aria-hidden />
                    </a>
                    <a
                      href={`mailto:${DATA.contact.email}`}
                      aria-label={`Email ${DATA.contact.email}`}
                      title="Email"
                      className={footerSocialClass}
                    >
                      <Mail className="size-[18px]" aria-hidden />
                    </a>
                  </div>
                </div>

                <nav
                  aria-label="Footer"
                  className="flex flex-wrap gap-x-5 gap-y-2 text-[15px] font-medium text-muted-foreground sm:pt-1"
                >
                  <Link href="/#projects" className={footerLinkClass}>
                    Projects
                  </Link>
                  <Link href="/#about" className={footerLinkClass}>
                    About
                  </Link>
                  <Link href="/blog" className={footerLinkClass}>
                    Blog
                  </Link>
                  <a
                    href={DATA.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={footerLinkClass}
                  >
                    Resume
                  </a>
                </nav>
              </div>

              <div className="mt-7 flex flex-col gap-3 border-t border-border/70 pt-5 text-sm text-muted-foreground min-[520px]:flex-row min-[520px]:items-center min-[520px]:justify-between">
                <p>© {new Date().getFullYear()} Ashish Kumar Tiwari</p>
                <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <span>Designed &amp; built with curiosity ♡</span>
                  <span aria-hidden>·</span>
                  <span>
                    Bhopal, India · <FooterClock />
                  </span>
                  <span aria-hidden>·</span>
                  <a
                    href="#top"
                    className="link-underline group inline-flex items-center gap-1 font-medium transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    Back to top
                    <ArrowUp
                      className="size-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
                      aria-hidden
                    />
                  </a>
                </p>
              </div>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
