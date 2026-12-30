import { PageHeader } from "@/components/PageHeader";
import { ProjectsExplorer } from "@/components/ProjectsExplorer";
import { getProjectsWithLiveStars } from "@/lib/github";
import { listedProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/site-pages";
import { siteConfig, type Lang } from "@/site.config";

export function projectsMetadata(lang: Lang) {
  return lang === "tr"
    ? pageMetadata("/projects", "Projeler", "tincan, YOVI, Linux’ta süreç yönetimi, kendi sunucumda çalıştırdığım yazılımlar ve eski projelerim.", lang)
    : pageMetadata("/projects", "Projects", "tincan, YOVI, Linux process supervision, self-hosted software and my Istanbul homelab.");
}

export async function Projects({ lang }: { lang: Lang }) {
  const tr = lang === "tr";
  const projects = await getProjectsWithLiveStars(lang);
  const projectsJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: tr ? "Projeler" : "Projects",
    description: projectsMetadata(lang).description,
    itemListElement: listedProjects(projects).map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": project.category === "Public" ? "SoftwareSourceCode" : "CreativeWork",
        name: project.name,
        description: project.description,
        ...(project.category === "Public" && { codeRepository: project.repo ?? project.href }),
        url: new URL(project.href, siteConfig.url).href,
      },
    })),
  };

  return (
    <div lang={lang} className="font-ui text-[15px] leading-[1.75]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd) }} />
      <PageHeader name="projects" section={1} lang={lang} kind={tr ? "Kullanıcı Komutları" : "User Commands"}
        summary={tr ? "geliştirdiğim araçlar ve ekip projeleri" : "tools I maintain and projects I’ve worked on"} />
      <ProjectsExplorer projects={projects} lang={lang} />
    </div>
  );
}
