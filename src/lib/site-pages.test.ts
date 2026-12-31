import { describe, expect, it, vi } from "vitest";
import { GET as llms } from "@/app/llms.txt/route";
import sitemap from "@/app/sitemap";
import { siteConfig } from "@/site.config";
import nextConfig from "../../next.config";
import { homeProjects, listedProjects, projectsFor } from "./projects";
import { languageUrls, pageMetadata, translatedPages } from "./site-pages";

vi.mock("next/headers", () => ({
  headers: async () => new Headers({ host: "bilalyazicioglu.com" }),
}));

describe("site metadata", () => {
  it("links both languages to their own canonical page and social preview", async () => {
    const urls = await sitemap();
    for (const path of translatedPages) {
      const languages = languageUrls(path);
      for (const lang of ["en", "tr"] as const) {
        const meta = pageMetadata(path, "title", "description", lang);
        expect(meta.alternates).toEqual({ canonical: languages[lang], languages });
        expect(meta.openGraph?.url).toBe(languages[lang]);
        expect(meta.openGraph?.locale).toBe(lang === "tr" ? "tr_TR" : "en_US");
        expect(urls.find((page) => page.url === languages[lang])?.alternates?.languages).toEqual(languages);
      }
    }
    expect(languageUrls("/open-source").en).toBe(`${siteConfig.url}/open-source`);
  });

  it("keeps project notes available on site and out of discovery feeds", async () => {
    const path = "/projects/ball-balancing-robot";
    for (const lang of ["en", "tr"] as const) {
      const projects = projectsFor(lang);
      expect(projects.some((p) => p.href === path)).toBe(true);
      expect(listedProjects(projects).some((p) => p.href === path)).toBe(false);
      expect(homeProjects(projects).map((p) => p.slug)).toEqual(["tincan", "yovi", "portfolio"]);
    }
    expect(JSON.stringify(await sitemap())).not.toContain(path);
    expect(await llms().text()).not.toContain(path);
    const headers = await nextConfig.headers?.();
    for (const source of [path, "/ball-balancing-robot/:path*"]) {
      expect(headers?.find((rule) => rule.source === source)?.headers).toContainEqual({
        key: "X-Robots-Tag",
        value: expect.stringContaining("noindex"),
      });
    }
  });
});
