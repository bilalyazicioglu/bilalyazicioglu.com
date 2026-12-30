"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/site.config";
import { pageLanguage, pagePath, translatedPages } from "@/lib/site-pages";
import { TerminalButton } from "@/components/terminal/TerminalButton";
import { ThemeToggle } from "@/components/ThemeToggle";

const linkGroups = [
  [
    { href: "/", en: "home", tr: "ana sayfa" },
    { href: "/about", en: "about", tr: "hakkımda" },
    { href: "/projects", en: "projects", tr: "projeler" },
    { href: "/open-source", en: "open source", tr: "yamalar" },
  ],
  [
    { href: "/blog", en: "blog", tr: "blog" },
    { href: "/offline", en: "offline", tr: "offline" },
    { href: "/infra", en: "infra", tr: "infra" },
  ],
];

export function Navbar() {
  const pathname = usePathname();
  const lang = pageLanguage(pathname);
  const path = lang === "tr" ? pathname.slice(3) || "/" : pathname;
  const other = lang === "tr" ? "en" : "tr";

  return (
    <header lang={lang} className="site-nav grid grid-cols-[1fr_auto] items-center gap-y-2.5 pb-6 font-ui md:flex md:justify-between">
      <nav aria-label="Site" className="contents md:flex">
        {linkGroups.map((group) => (
          <div key={group[0].href} className="flex items-center first:col-span-2">
            {group.map((link) => {
              const active = path === link.href || path.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={pagePath(link.href, lang)}
                  aria-current={active ? "page" : undefined}
                  className={`whitespace-nowrap underline-offset-4 transition-colors ${
                    active ? "text-ink underline decoration-accent" : "text-muted hover:text-ink"
                  }`}
                >
                  {link[lang]}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="flex items-center gap-1.5 sm:gap-2.5">
        {translatedPages.includes(path) && (
          <Link href={pagePath(path, other)} lang={other} hrefLang={other}
            aria-label={other === "tr" ? "Türkçe" : "English"} className="text-muted hover:text-ink">
            {other}
          </Link>
        )}
        <ThemeToggle />
        <TerminalButton labelled />
        <a
          href={`mailto:${siteConfig.email}`}
          className="rounded-[4px] bg-accent px-1.5 py-1 text-[12px] text-accent-ink transition-colors hover:bg-ink hover:text-canvas sm:px-2.5"
        >
          {lang === "tr" ? "iletişim" : "contact"}
        </a>
      </div>
    </header>
  );
}
