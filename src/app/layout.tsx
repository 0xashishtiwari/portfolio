import Navbar from "@/components/navbar";
import OnekoCat from "@/components/oneko-cat";
import { ThemeProvider } from "@/components/theme-provider";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import { DM_Sans, Manrope } from "next/font/google";
import { ArrowUp } from "lucide-react";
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
            <div className="mx-auto flex w-full max-w-[800px] flex-col gap-3 px-5 pt-6 pb-12 text-[15px] text-muted-foreground sm:flex-row sm:items-start sm:justify-between sm:px-6">
              <div>
                <p>
                  © {new Date().getFullYear()} {DATA.name}
                </p>
                <p className="mt-1 text-[13px] text-muted-foreground/70">
                  Designed &amp; built by Ashish.
                </p>
              </div>
              <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span>
                  {DATA.location} ·{" "}
                  <a
                    href={`mailto:${DATA.contact.email}`}
                    className="link-underline transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {DATA.contact.email}
                  </a>
                </span>
                <span aria-hidden>·</span>
                <a
                  href="#top"
                  className="link-underline inline-flex items-center gap-1 font-medium transition-colors hover:text-accent-solid focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Back to top
                  <ArrowUp className="size-3.5" aria-hidden />
                </a>
              </p>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
