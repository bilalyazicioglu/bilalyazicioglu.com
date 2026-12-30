import { NextResponse } from "next/server";
import { profile, siteConfig } from "@/site.config";
import { TINCAN_URL } from "@/lib/tincan-host";
import { getAllPosts } from "@/lib/blog";
import { listedProjects, projects } from "@/lib/projects";
import { education, skills } from "@/lib/resume";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  const base = siteConfig.url;
  const projectLines = listedProjects(projects)
    .filter((project) => !project.older)
    .map((project) => `- [${project.name}](${new URL(project.href, base)}) — ${project.description}`)
    .join("\n");
  const postLines = getAllPosts()
    .map((post) => `- [${post.title}](${base}/blog/${post.slug}) (${post.date}, ${post.lang}) — ${post.summary}`)
    .join("\n");
  const content = `# ${siteConfig.name}

> ${profile.en.bio}

> ${profile.tr.bio}

## Links
- [About](${base}/about) / [Hakkımda](${base}/tr/about)
- [Kernel patches, reviews and merged pull requests](${base}/open-source) / [Açık kaynak](${base}/tr/open-source)
- [Projects](${base}/projects) / [Projeler](${base}/tr/projects)
- [GitHub](https://github.com/${siteConfig.githubUsername})
- [Homelab metrics](${base}/infra)
- [Places and books](${base}/offline)

## Projects
${projectLines}
- [tincan documentation](${TINCAN_URL}/llms-full.txt)

## Education
${education.map((e) => `- ${e.school} (${e.period}) — ${e.program}`).join("\n")}

## Skills
${Object.entries(skills).map(([group, list]) => `- ${group} — ${list.join(", ")}`).join("\n")}

## Writing
${postLines}
`;

  return new NextResponse(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
