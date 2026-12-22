import type { Metadata } from "next";
import { ManSection, manLink } from "@/components/Man";
import { PageHeader } from "@/components/PageHeader";
import { kernelCommit, kernelPatches, mergedPullRequests, pullRequest } from "@/lib/contributions";
import { siteConfig } from "@/site.config";

const title = "Open source";
const description = "Selected Linux driver patches and merged pull requests in Telegraf, Grafana Operator, Bothy and instagram-cli.";
const url = `${siteConfig.url}/open-source`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: ["/og-image.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
};

export default function OpenSourcePage() {
  return (
    <div className="font-ui text-[15px] leading-[1.75] [overflow-wrap:anywhere]">
      <PageHeader name="open-source" section={7} kind="Miscellaneous" summary="selected patches and pull requests" />

      <ManSection title="CONTENTS">
        <nav aria-label="Contributions" className="flex flex-wrap gap-x-[2ch] gap-y-1">
          <a href="#linux" className={manLink}>Linux kernel</a>
          {mergedPullRequests.map(({ name, id }) => (
            <a key={id} href={`#${id}`} className={manLink}>{name}</a>
          ))}
        </nav>
      </ManSection>

      <ManSection id="linux" title="LINUX KERNEL">
        <div className="space-y-6">
          {kernelPatches.map(({ tree, repository, patches }) => (
            <div key={tree}>
              <h3 className="mb-2">
                <span className="font-bold">{tree}</span>
                <span className="text-muted"> · accepted</span>
              </h3>
              <ul className="space-y-4">
                {patches.map(({ sha, title, summary, test, thread }) => (
                  <li key={sha}>
                    <h4 className="font-normal">
                      <a className={manLink} href={kernelCommit(repository, sha)}>{title}</a>
                    </h4>
                    <p className="mt-1 max-w-[68ch]">{summary}</p>
                    <p className="mt-1 text-[13.5px] text-muted">
                      {test}{" "}
                      <a
                        href={`https://lore.kernel.org/all/${thread}.git-patchwork-notify@kernel.org/T/`}
                        aria-label={`Mailing list discussion for ${title}`}
                        className={manLink}
                      >
                        discussion
                      </a>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ManSection>

      <ManSection title="MERGED PULL REQUESTS">
        <div className="space-y-5">
          {mergedPullRequests.map(({ name, id, repo, pulls }) => (
            <div key={id} id={id} className="scroll-mt-6">
              <h3 className="mb-1 font-bold">{name}</h3>
              <ul className="space-y-2">
                {pulls.map(({ number, summary }) => (
                  <li key={number} className="grid grid-cols-[6ch_minmax(0,1fr)] gap-x-[2ch] sm:gap-x-[3ch]">
                    <a
                      href={pullRequest(repo, number)}
                      className={`${manLink} self-start`}
                      aria-label={`${name} pull request #${number}`}
                    >
                      #{number}
                    </a>
                    <span>{summary}</span>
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
