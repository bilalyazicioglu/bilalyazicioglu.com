"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Project, ProjectCategory } from "@/lib/projects";
import type { Lang } from "@/site.config";
import { ManSection, manLink } from "@/components/Man";

const categories: (ProjectCategory | "All")[] = ["All", "Public", "Hardware", "Private"];

const labels = {
  en: { All: "all", Public: "public repo", Hardware: "hardware", Private: "private" },
  tr: { All: "tümü", Public: "herkese açık", Hardware: "donanım", Private: "özel" },
};

function ProjectLink({ href, children, siteOnly }: { href: string; children: React.ReactNode; siteOnly?: boolean }) {
  const external = /^https?:\/\//.test(href);
  return (
    <Link
      href={href}
      prefetch={siteOnly ? false : undefined}
      rel={siteOnly ? "nofollow" : external ? "noopener noreferrer" : undefined}
      target={external ? "_blank" : undefined}
      className={`${manLink} break-all`}
    >
      {children}
    </Link>
  );
}

function Entry({ project, lang }: { project: Project; lang: Lang }) {
  const link = project.siteOnly
    ? (lang === "tr" ? "proje notları (EN)" : "project notes")
    : project.href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  return (
    <div data-nosnippet={project.siteOnly || undefined} className="flex flex-col gap-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-bold">{project.name}</h3>
        <p className="text-[13px] text-muted">{labels[lang][project.category]}</p>
      </div>
      <p className="max-w-[64ch] font-body text-[15px] leading-relaxed">{project.description}</p>
      {project.stats.length > 0 && (
        <dl className="flex flex-wrap gap-x-5 gap-y-0.5 text-[13px]">
          {project.stats.map((stat) => (
            <div key={stat.label} className="flex gap-1.5">
              <dt className="text-muted lowercase">{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <p className="flex flex-wrap gap-x-5 text-[13.5px]">
        <ProjectLink href={project.href} siteOnly={project.siteOnly}>{link}</ProjectLink>
        {project.repo && <ProjectLink href={project.repo}>{lang === "tr" ? "kaynak kodu" : "source"}</ProjectLink>}
      </p>
    </div>
  );
}

export function ProjectsExplorer({ projects, lang }: { projects: Project[]; lang: Lang }) {
  const tr = lang === "tr";
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(
    () =>
      Object.fromEntries(
        categories.map((cat) => [cat, cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length])
      ) as Record<(typeof categories)[number], number>,
    [projects]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((project) => category === "All" || project.category === category)
      .filter((project) => [project.name, project.slug].some((name) => name.toLowerCase().includes(q)));
  }, [category, query, projects]);

  const current = filtered.filter((p) => !p.older);
  const older = filtered.filter((p) => p.older);

  return (
    <ManSection title={tr ? "PROJELER" : "PROJECTS"}>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 text-[13.5px]">
        <div role="group" aria-label={tr ? "Kategoriye göre filtrele" : "Filter by category"} className="flex flex-wrap gap-x-4 gap-y-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`underline-offset-4 transition-colors ${
                category === cat ? "text-ink underline decoration-accent" : "text-muted hover:text-ink"
              }`}
            >
              {labels[lang][cat]} ({counts[cat]})
            </button>
          ))}
        </div>
        <label className="flex items-baseline gap-2 text-muted">
          grep
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={tr ? "ad" : "name"}
            className="w-36 border-b border-ink/25 bg-transparent px-0.5 text-ink placeholder:text-muted/70 focus:border-accent focus:outline-none"
          />
        </label>
      </div>

      {current.length > 0 && (
        <ul>
          {current.map((project) => (
            <li key={project.slug} className="border-t border-ink/15 py-5 first:border-t-0 first:pt-1">
              <Entry project={project} lang={lang} />
            </li>
          ))}
        </ul>
      )}
      {older.length > 0 && (
        <section className="mt-5">
          <h3 className="font-bold">{tr ? "ESKİ PROJELER" : "OLDER PROJECTS"}</h3>
          <ul className="mt-2 space-y-2">
            {older.map((project) => (
              <li key={project.slug}>
                <ProjectLink href={project.href}>{project.name}</ProjectLink>
                <span className="ml-2 text-muted">{project.description}</span>
              </li>
            ))}
          </ul>
        </section>
      )}
      {!filtered.length && (
        <p className="py-6 text-muted">
          {tr ? "Bu aramayla eşleşen proje yok." : "No projects match this search."}
        </p>
      )}
    </ManSection>
  );
}
