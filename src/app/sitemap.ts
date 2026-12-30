import type { MetadataRoute } from "next";
import { siteConfig } from "@/site.config";
import { languageUrls, translatedPages } from "@/lib/site-pages";
import { getAllPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {

  const baseUrl = siteConfig.url;

  // Main static pages
  const staticPages: MetadataRoute.Sitemap = [
    ...translatedPages.flatMap((path) => {
      const languages = languageUrls(path);
      return Object.values(languages).map((url): MetadataRoute.Sitemap[number] => ({
        url,
        alternates: { languages },
        changeFrequency: path === "/about" ? "monthly" : "weekly",
        priority: path === "/" ? 1 : 0.8,
      }));
    }),
    {
      url: `${baseUrl}/offline`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/infra`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.5,
    },
  ];

  // Dynamic blog post pages
  const blogPosts: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...blogPosts];
}
