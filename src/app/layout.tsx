import Navbar from "@/components/navbar";
import EarthFooter from "@/components/earth-footer";
import SideNav from "@/components/side-nav";
import OnekoCat from "@/components/oneko-cat";
import { ThemeProvider } from "@/components/theme-provider";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";
import {
  DM_Sans,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import { allPosts } from "content-collections";
import "./globals.css";

// Body — DM Sans: warm, humanist, editorial at text sizes
const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "700"],
  display: "swap",
});

// Serif — hero name, torn-paper year labels, handwritten margin notes
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
});

// Clean grotesque — hero location / headline / description
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter-src",
  display: "swap",
});

// Mono — dates, locations, meta chips
const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetmono",
  weight: ["400", "500", "600"],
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
  const palettePosts = [...allPosts]
    .sort((a, b) => (new Date(a.publishedAt) > new Date(b.publishedAt) ? -1 : 1))
    .map((post) => ({
      title: post.title,
      href: `/blog/${post._meta.path.replace(/\.mdx$/, "")}`,
    }));

  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "relative min-h-screen bg-outer font-sans text-foreground antialiased",
          dmSans.variable,
          inter.variable,
          instrumentSerif.variable,
          jetBrainsMono.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar posts={palettePosts} />
          <SideNav />
          <OnekoCat />

          {/* Dotted gutters flanking the frame on wide screens */}
          <div
            aria-hidden
            className="pointer-events-none fixed inset-0 z-0 hidden select-none overflow-hidden xl:block"
          >
            <div className="relative mx-auto h-full w-full max-w-[760px]">
              <div className="absolute inset-y-0 right-full w-48 [mask-image:linear-gradient(to_bottom,transparent,black_6rem,black_calc(100%_-_6rem),transparent)]">
                <div className="gutter-dots absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_78%)]" />
              </div>
              <div className="absolute inset-y-0 left-full w-48 [mask-image:linear-gradient(to_bottom,transparent,black_6rem,black_calc(100%_-_6rem),transparent)]">
                <div className="gutter-dots absolute inset-0 [mask-image:linear-gradient(to_right,black,transparent_78%)]" />
              </div>
            </div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[760px]">
            <div className="border-x border-border bg-muted/40">
              <div
                id="top"
                className="relative flex min-h-dvh flex-col border-x border-border bg-background"
              >
                {children}

                <EarthFooter />
              </div>
            </div>
          </div>

          {/* Sticky bottom fade: scrolling content dissolves into the
              background instead of hitting a hard viewport edge.
              Above page content (z-30), below header (z-40) and overlays. */}
          <div
            aria-hidden
            className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center"
          >
            <div className="h-20 w-full max-w-[760px] bg-gradient-to-t from-background via-background/60 to-transparent sm:h-28" />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
