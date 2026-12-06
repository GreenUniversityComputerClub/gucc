import type React from "react";
import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { NavProgress } from "@/components/nav-progress";
import { SelectionStage } from "@/components/live-cursors";
import { Footer } from "@/components/footer";
import FloatingChatbot from "@/components/chatbot/floating-chatbot";
import { SignedInChrome } from "@/components/notifications/signed-in-chrome";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE, SITE_KEYWORDS, SITE_URL } from "@/lib/seo/site";
import { graph, organizationSchema, websiteSchema } from "@/lib/seo/schema";
import { getLatestExecutiveYear } from "@/app/executives/util";
import { getPublicSetting } from "@/lib/public/data";
import { MEDIA_BASE_URL } from "@/lib/api/config";

// Self-hosted at build time (no request to Google from the browser); globals.css names them.
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE.name} (${SITE.shortName}) — Green University of Bangladesh`,
    // Page titles read "<page> | Green University Computer Club (GUCC)".
    template: `%s | ${SITE.name} (${SITE.shortName})`,
  },
  description: SITE.description,
  keywords: [...SITE_KEYWORDS],
  applicationName: SITE.name,
  category: "education",
  authors: [{ name: SITE.name, url: `${SITE_URL}/` }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} (${SITE.shortName})`,
    description: SITE.description,
    url: `${SITE_URL}/`,
    locale: SITE.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} (${SITE.shortName})`,
    description: SITE.shortDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      // Large image previews are what put executive portraits in the SERP.
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/android-chrome-192x192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    shortcut: ["/favicon.ico"],
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    title: SITE.shortName,
    statusBarStyle: "black-translucent",
  },
  formatDetection: {
    telephone: false,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : {},
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f9f5" },
    { media: "(prefers-color-scheme: dark)", color: "#07140f" },
  ],
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // The navbar's Executives link opens the current committee, as it always has. If the API is
  // briefly unreachable while a cached page is being refreshed, the error propagates so the last
  // good page keeps being served, instead of caching a navbar without its menu for hours. Only
  // the build itself falls back (a page must exist to deploy).
  const degrade = <T,>(p: Promise<T>) => (process.env.NEXT_PHASE === "phase-production-build" || process.env.NODE_ENV !== "production" ? p.catch(() => null) : p);
  const [executivesYear, services] = await Promise.all([
    degrade(getLatestExecutiveYear()),
    // The Services menu (lost & found, …) is edited by leaders in the dashboard.
    degrade(getPublicSetting<{ items?: Array<{ label: string; href: string; description?: string; visible?: boolean }> }>("nav.services")),
  ]);
  return (
    <html lang="en" suppressHydrationWarning className={`dark ${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <head>
        {/* Warm up the origins the first paint depends on: club photos come from the media origin. */}
        {MEDIA_BASE_URL.startsWith("https://") && <link rel="preconnect" href={new URL(MEDIA_BASE_URL).origin} />}
        <link rel="dns-prefetch" href="https://github.com" />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {/* Site-wide entity graph: consolidates GUCC as one entity for search engines. */}
        <JsonLd id="gucc-site-schema" data={graph(organizationSchema(), websiteSchema())} />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={true}
          disableTransitionOnChange={false}
        >
          <NavProgress />
          <div className="flex min-h-screen flex-col">
            <Navbar executivesHref={executivesYear ? `/executives/${executivesYear}` : "/executives"}
              services={[
                { label: "Routine Scheduler", href: "/scheduler", description: "Build a conflict-free class routine for Spring 2027" },
                ...(services?.items ?? []).filter((i) => i.visible !== false && typeof i.href === "string" && i.href.startsWith("/")),
              ].filter((item, index, items) => items.findIndex((other) => other.href === item.href) === index)} />
            <SelectionStage id="main-content" className="flex-1">{children}</SelectionStage>
            <Footer />
            <FloatingChatbot />
            <SignedInChrome />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
