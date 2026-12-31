import type { Metadata } from "next";
import { Silkscreen, IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider, themeScript } from "@/components/ThemeProvider";
import { siteConfig } from "@/site.config";
import { pageMetadata } from "@/lib/site-pages";
import { skills } from "@/lib/resume";

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

// Plex Sans and Plex Mono are drawn on the same skeleton, so the labels and the
// prose read as one voice instead of two borrowed ones. Only 400 and 700 are
// loaded because those are the only weights the site actually sets.
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...pageMetadata("/", siteConfig.role, siteConfig.bio),
  title: {
    default: `${siteConfig.name} — ${siteConfig.role}`,
    template: `%s — ${siteConfig.name}`,
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-48.png", type: "image/png", sizes: "48x48" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  keywords: [
    siteConfig.name,
    ...siteConfig.alternateNames,
    "Linux kernel",
    "Linux çekirdeği",
    "Systems programming",
    "Sistem programlama",
    "Open source",
    "tincan",
    "Rust",
    "C",
    "Go",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteConfig.url}/#person`,
  name: siteConfig.name,
  alternateName: siteConfig.alternateNames,
  url: siteConfig.url,
  image: `${siteConfig.url}/icon-512.png`,
  description: siteConfig.bio,
  knowsLanguage: ["en", "tr", "es"],
  email: siteConfig.email,
  sameAs: siteConfig.socials.filter((social) => social.href.startsWith("https://")).map((social) => social.href),
  knowsAbout: ["Linux kernel", "Systems programming", ...Object.values(skills).flat()],
  affiliation: { "@type": "CollegeOrUniversity", name: "Marmara University" },
};

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  name: siteConfig.name,
  url: siteConfig.url,
  image: `${siteConfig.url}/og-image.png`,
  inLanguage: ["en", "tr"],
};

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${siteConfig.url}/#profilepage`,
  url: siteConfig.url,
  name: `${siteConfig.name} — Profile`,
  mainEntity: {
    "@id": `${siteConfig.url}/#person`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${silkscreen.variable} ${plexSans.variable} ${plexMono.variable} h-full`}
      // `data-theme` is written by the inline script below before React ever
      // sees this element, which is exactly the mismatch React would warn about.
      suppressHydrationWarning
    >
      <head>
        {/* First thing in <head>, so the palette is settled before the first
            paint rather than after it. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Icons come from `metadata.icons` above, so a page can swap them. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personJsonLd, webSiteJsonLd, profilePageJsonLd]),
          }}
        />
      </head>
      {/* The site's frame lives in (site)/layout.tsx; the tincan showcase
          brings its own, so the root only owns what every page shares. */}
      <body className="min-h-full antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
