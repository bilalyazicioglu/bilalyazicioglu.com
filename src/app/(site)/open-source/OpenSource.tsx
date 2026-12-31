import { ManSection, manLink } from "@/components/Man";
import { PageHeader } from "@/components/PageHeader";
import {
  githubReview, kernelCommit, kernelReviews, lore, loreSearch, mainlinePatches, mergedPullRequests, pullRequest,
} from "@/lib/contributions";
import { pageMetadata } from "@/lib/site-pages";
import type { Lang } from "@/site.config";

export function openSourceMetadata(lang: Lang) {
  return lang === "tr"
    ? pageMetadata("/open-source", "Açık kaynak yamaları ve incelemeler", "Linux çekirdeğine giren Bluetooth ve NFC düzeltmelerim, incelemeler ve birleştirilen GitHub katkılarım.", lang)
    : pageMetadata("/open-source", "Open source patches and reviews", "Linux Bluetooth and NFC fixes in mainline, reviews, and merged pull requests for Telegraf, Grafana Operator and OpenTelemetry.");
}

export function OpenSource({ lang }: { lang: Lang }) {
  const tr = lang === "tr";
  return (
    <div lang={lang} className="font-ui text-[15px] leading-[1.75] [overflow-wrap:anywhere]">
      <PageHeader name="open-source" section={7} lang={lang} kind={tr ? "Çeşitli" : "Miscellaneous"}
        summary={tr ? "seçtiğim yamalar, incelemeler ve katkılar" : "selected patches, reviews and pull requests"} />

      <ManSection title={tr ? "İÇİNDEKİLER" : "CONTENTS"}>
        <nav aria-label={tr ? "Katkılar" : "Contributions"} className="flex flex-wrap gap-x-[2ch] gap-y-1">
          <a href="#linux" className={manLink}>{tr ? "Linux çekirdeği" : "Linux kernel"}</a>
          <a href="#reviews" className={manLink}>{tr ? "İncelemeler" : "Reviews"}</a>
          {mergedPullRequests.map(({ name, id }) => (
            <a key={id} href={`#${id}`} className={manLink}>{name}</a>
          ))}
        </nav>
      </ManSection>

      <ManSection id="linux" title={tr ? "LINUX ÇEKİRDEĞİ" : "LINUX KERNEL"}>
        <ul className="space-y-1">
          {mainlinePatches.map(({ sha, title }) => (
            <li key={sha} lang="en">
              <a className={manLink} href={kernelCommit(sha)}>{title}</a>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-muted">
          {tr ? "İncelemedeki yamalarım:" : "Patches under review:"}{" "}
          <a className={`${manLink} whitespace-nowrap`} href={loreSearch}>lore.kernel.org →</a>
        </p>
      </ManSection>

      <ManSection id="reviews" title={tr ? "İNCELEMELER VE TESTLER" : "REVIEWS AND TESTING"}>
        <ul className="space-y-1">
          {kernelReviews.map(({ role, message, title }) => (
            <li key={message} lang="en">
              <span className="text-muted">{role} · </span>
              <a className={manLink} href={lore(message)}>{title}</a>
            </li>
          ))}
          <li>
            <span className="text-muted">{tr ? "GitHub incelemesi" : "GitHub review"} · </span>
            <a className={manLink} href={githubReview.href}>{githubReview.title}</a>
          </li>
        </ul>
      </ManSection>

      <ManSection title={tr ? "BİRLEŞTİRİLEN PULL REQUEST’LER" : "MERGED PULL REQUESTS"}>
        <div className="space-y-5">
          {mergedPullRequests.map(({ name, id, repo, pulls }) => (
            <div key={id} id={id} className="scroll-mt-6">
              <h3 className="mb-1 font-bold">{name}</h3>
              <ul className="space-y-2">
                {pulls.map((pull) => (
                  <li key={pull.number} className="grid grid-cols-[6ch_minmax(0,1fr)] gap-x-[2ch] sm:gap-x-[3ch]">
                    <a href={pullRequest(repo, pull.number)} className={`${manLink} self-start`}
                      aria-label={`${name} pull request #${pull.number}`}>
                      #{pull.number}
                    </a>
                    <span>{pull[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ManSection>
    </div>
  );
}
