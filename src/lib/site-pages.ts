import type { Metadata } from "next";
import { profile, siteConfig, type Lang } from "@/site.config";

export const translatedPages = ["/", "/about", "/projects", "/open-source"];

export function pageLanguage(pathname: string): Lang {
  return pathname === "/tr" || pathname.startsWith("/tr/") ? "tr" : "en";
}

export function pagePath(path: string, lang: Lang) {
  if (lang === "en" || !translatedPages.includes(path)) return path;
  return path === "/" ? "/tr" : `/tr${path}`;
}

export function languageUrls(path: string) {
  return {
    en: new URL(path, siteConfig.url).href,
    tr: new URL(pagePath(path, "tr"), siteConfig.url).href,
  };
}

export function pageMetadata(path: string, title: string, description: string, lang: Lang = "en"): Metadata {
  const translated = translatedPages.includes(path);
  const languages = translated ? languageUrls(path) : undefined;
  const canonical = languages?.[lang] ?? new URL(path, siteConfig.url).href;
  const fullTitle = path === "/" ? `${siteConfig.name} — ${title}` : `${title} — ${siteConfig.name}`;
  const image = lang === "tr" ? "/og-image-tr.png" : "/og-image.png";
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical, languages },
    openGraph: {
      type: path === "/about" ? "profile" : "website",
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      url: canonical,
      locale: lang === "tr" ? "tr_TR" : "en_US",
      alternateLocale: translated ? [lang === "tr" ? "en_US" : "tr_TR"] : undefined,
      images: [{ url: image, width: 1200, height: 630, alt: `${siteConfig.name} — ${profile[lang].role}` }],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
