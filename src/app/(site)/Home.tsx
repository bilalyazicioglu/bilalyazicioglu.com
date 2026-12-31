import Link from "next/link";
import { ManPrompt, ManRows, ManSection, ManTitle, manLink } from "@/components/Man";
import { HeroPrompt } from "@/components/terminal/HeroPrompt";
import { formatNumber } from "@/components/infra/format";
import { oneLanguage } from "@/lib/cli/render";
import { getAllPosts } from "@/lib/blog";
import { getInfra } from "@/lib/infra";
import { homeProjects, projectsFor } from "@/lib/projects";
import { pagePath, pageMetadata } from "@/lib/site-pages";
import { profile, siteConfig, type Lang } from "@/site.config";

export const homeMetadata = (lang: Lang) => pageMetadata("/", profile[lang].role, profile[lang].bio, lang);

function vitals(live: Awaited<ReturnType<typeof getInfra>>["live"], lang: Lang) {
  const percent = (n: number) => lang === "tr" ? `%${formatNumber(n)}` : `${formatNumber(n)}%`;
  return [
    live.cpuPercent === null ? null : `cpu ${percent(live.cpuPercent)}`,
    live.memoryPercent === null ? null : `${lang === "tr" ? "bellek" : "memory"} ${percent(live.memoryPercent)}`,
    live.temperatureC === null ? null : `${formatNumber(live.temperatureC)}°C`,
  ].filter(Boolean).join(", ");
}

export async function Home({ lang }: { lang: Lang }) {
  const tr = lang === "tr";
  const infra = await getInfra();
  const posts = oneLanguage(getAllPosts(), lang).slice(0, 5);
  const status = vitals(infra.live, lang);
  const cpu = infra.specs.cpuModel;

  return (
    <div lang={lang} className="font-ui text-[15px] leading-[1.75]">
      <ManPrompt command="man bilal" />
      <ManTitle name="bilal" section={1} kind={tr ? "Kullanıcı Komutları" : "User Commands"} />

      <ManSection title={tr ? "AD" : "NAME"}>
        <h1 className="text-[clamp(14px,4.25vw,16px)] leading-relaxed">
          <strong className="whitespace-nowrap">{siteConfig.name}</strong>, {profile[lang].role}
        </h1>
      </ManSection>

      <ManSection title={tr ? "AÇIKLAMA" : "DESCRIPTION"}>
        <p className="max-w-[64ch] text-pretty">
          {profile[lang].bioParts.map((part) => typeof part === "string" ? part : (
            <Link key={part.href} href={part.href} className={manLink}>{part.label}</Link>
          ))}
        </p>
      </ManSection>

      <ManSection id="upstream" title={tr ? "KATKILAR" : "UPSTREAM"}>
        <p className="max-w-[64ch]">
          {profile[lang].upstream}{" "}
          <Link href={pagePath("/open-source", lang)} className={`${manLink} whitespace-nowrap`}>
            {tr ? "yamalar" : "patches"} →
          </Link>
        </p>
      </ManSection>

      <ManSection id="projects" title={tr ? "PROJELER" : "PROJECTS"}>
        <ul className="grid gap-x-[3ch] sm:grid-cols-[max-content_minmax(0,1fr)]">
          {homeProjects(projectsFor(lang)).map((project) => (
            <li key={project.slug} className="grid items-start pb-2 last:pb-0 sm:col-span-full sm:grid-cols-subgrid">
              <Link
                href={project.href}
                {...(project.href.startsWith("https:") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`${manLink} justify-self-start`}
              >
                {project.name}
              </Link>
              <span>{project.short}</span>
            </li>
          ))}
        </ul>
        <p className="mt-2">
          <Link href={pagePath("/projects", lang)} className={manLink}>
            {tr ? "tüm projeler" : "all projects"} →
          </Link>
        </p>
      </ManSection>

      <ManSection id="writing" title={tr ? "YAZILAR" : "WRITING"}>
        <ManRows>
          {posts.map((post) => (
            <div key={post.slug} className="contents">
              <time dateTime={post.date} className="tabular-nums text-muted">{post.date.slice(0, 10)}</time>
              <Link href={`/blog/${post.slug}`} lang={post.lang} className={manLink}>{post.title}</Link>
            </div>
          ))}
        </ManRows>
      </ManSection>

      <ManSection id="host" title={tr ? "SUNUCU" : "HOST"}>
        <p className="max-w-[64ch]">
          {tr
            ? `Bu sayfayı İstanbul’daki ev sunucum${cpu ? ` (${cpu})` : ""} az önce oluşturdu.`
            : `Rendered a moment ago by ${cpu ? `an ${cpu}` : "a small machine"} in my homelab in Istanbul.`}
          {status && ` ${status}.`}{" "}
          <Link href="/infra" className={`${manLink} whitespace-nowrap`}>{tr ? "altyapı" : "infra"} →</Link>
        </p>
      </ManSection>

      <ManSection title={tr ? "AYRICA BAKIN" : "SEE ALSO"}>
        <p>
          {siteConfig.socials.filter((s) => s.href.startsWith("https:")).map(({ label, href }) => (
            <span key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className={manLink}>{label.toLowerCase()}</a>,{" "}
            </span>
          ))}
          <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer" className={manLink}>resume.pdf</a>,{" "}
          <Link href={pagePath("/about", lang)} className={manLink}>{tr ? "hakkımda" : "about"}</Link>,{" "}
          <a href={`mailto:${siteConfig.email}`} className={`${manLink} break-all`}>{siteConfig.email}</a>
        </p>
      </ManSection>

      <HeroPrompt lang={lang} />
    </div>
  );
}
