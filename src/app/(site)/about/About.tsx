import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { ManRows, ManSection, manLink } from "@/components/Man";
import { resume } from "@/lib/resume";
import { pageMetadata, pagePath } from "@/lib/site-pages";
import { TINCAN_URL } from "@/lib/tincan-host";
import { siteConfig, type Lang } from "@/site.config";

export function aboutMetadata(lang: Lang) {
  return lang === "tr"
    ? pageMetadata("/about", "Hakkımda", "Linux çekirdeğine katkılarım, tincan, İstanbul’daki ev sunucum, Marmara Üniversitesi ve Oviedo’daki Erasmus dönemim.", lang)
    : pageMetadata("/about", "About", "My work on Linux drivers and tincan, my homelab in Istanbul, and studying at Marmara University and Universidad de Oviedo.");
}

export function About({ lang }: { lang: Lang }) {
  const tr = lang === "tr";
  const { experience, education, skills } = resume(lang);
  const url = new URL(pagePath("/about", lang), siteConfig.url).href;
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${url}#webpage`,
    url,
    name: tr ? `${siteConfig.name} hakkında` : `About ${siteConfig.name}`,
    description: aboutMetadata(lang).description,
    inLanguage: lang,
    mainEntity: { "@id": `${siteConfig.url}/#person` },
  };

  return (
    <div lang={lang} className="font-ui text-[15px] leading-[1.75]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <PageHeader name="about" section={7} lang={lang} kind={tr ? "Çeşitli" : "Miscellaneous"}
        summary={tr ? "Bilal hakkında" : "who I am and what I work on"}>
        <div className="flex flex-col-reverse gap-5 sm:flex-row sm:items-start">
          <div className="flex flex-col gap-3">
            {tr ? (
              <>
                <p>
                  Linux çekirdeğinde aygıt sürücüleri üzerinde çalışıyorum.
                  ThinkPad’imde Bluetooth’u kapattığımda bellekte kalan USB tamponlarının peşine
                  düştüm. Bu çalışmadan çıkan düzeltmeler ve NFC sürücüsüne gönderdiğim yamalar{" "}
                  <Link href="/tr/open-source" className={manLink}>açık kaynak</Link> sayfasında.
                </p>
                <p>
                  Rust ile yazdığım terminal sohbet uygulaması{" "}
                  <a href={`${TINCAN_URL}/tr`} className={manLink}>tincan</a>’ın bakımını yapıyorum.
                  Bu siteyi de İstanbul’daki <Link href="/infra" className={manLink}>ev sunucumda</Link> çalıştırıyorum.
                </p>
              </>
            ) : (
              <>
                <p>
                  I contribute to the Linux kernel, mostly by tracking down bugs in device drivers.
                  On my ThinkPad, turning Bluetooth off left USB buffers behind. The fixes for that leak
                  and my work on the Marvell NFC driver are in my{" "}
                  <Link href="/open-source" className={manLink}>kernel patches</Link>.
                </p>
                <p>
                  I maintain <a href={TINCAN_URL} className={manLink}>tincan</a>, a terminal chat client
                  I wrote in Rust. I also run this site on a{" "}
                  <Link href="/infra" className={manLink}>small server</Link> at home in Istanbul.
                </p>
              </>
            )}
            <p>{tr
              ? "Açık kaynaklı e-posta istemcisi Tuta’ya da çeviri katkısında bulundum."
              : "I’ve also contributed translations to Tuta, an open-source email client."}</p>
          </div>
          <Image src={siteConfig.heroAvatarUrl} alt={siteConfig.name} width={96} height={96}
            className="h-24 w-24 shrink-0 rounded-[6px] object-cover" />
        </div>
      </PageHeader>

      <ManSection title={tr ? "DENEYİM" : "EXPERIENCE"}>
        {experience.map((item) => (
          <div key={item.org}>
            <p><span className="font-bold">{item.org}</span>, {item.role}</p>
            <p className="text-[13.5px] text-muted">{item.place}, {item.period}</p>
            <p className="mt-1.5 max-w-[64ch] font-body leading-relaxed">{item.description}</p>
          </div>
        ))}
      </ManSection>

      <ManSection title={tr ? "EĞİTİM" : "EDUCATION"}>
        <div className="flex flex-col gap-3">
          {education.map((item) => (
            <div key={item.program}>
              <p><span className="font-bold">{item.school}</span>, {item.program}</p>
              <p className="text-[13.5px] text-muted">{item.place}, {item.period}</p>
            </div>
          ))}
        </div>
      </ManSection>

      <ManSection title={tr ? "BECERİLER" : "SKILLS"}>
        <ManRows stack className="gap-y-0.5 sm:gap-y-1">
          {Object.entries(skills).map(([group, items]) => (
            <div key={group} className="contents">
              <span className="text-muted lowercase">{group}</span>
              <span className="mb-2 sm:mb-0">{items.join(", ")}</span>
            </div>
          ))}
        </ManRows>
      </ManSection>

      <ManSection title={tr ? "BİLGİSAYARDAN UZAKTA" : "OFFLINE"}>
        <p className="max-w-[64ch]">
          {tr
            ? "Marmara’da ve Erasmus dönemimde Universidad de Oviedo’da basketbol oynadım. Seyahat etmeyi ve uzun doğa yürüyüşlerini seviyorum."
            : "I played basketball for Marmara and, during my Erasmus semester in Spain, for Universidad de Oviedo. I like travelling and long hikes."}{" "}
          <Link href="/offline" className={manLink}>{tr ? "Gezdiğim yerler ve kitaplar" : "Places and books"} →</Link>
        </p>
      </ManSection>

      <ManSection title={tr ? "AYRICA BAKIN" : "SEE ALSO"}>
        <p>
          <a href={siteConfig.resumeUrl} target="_blank" rel="noopener noreferrer" className={manLink}>resume.pdf</a>,{" "}
          <Link href={pagePath("/projects", lang)} className={manLink}>{tr ? "projeler" : "projects"}</Link>,{" "}
          <Link href="/blog" className={manLink}>blog</Link>
          {siteConfig.socials.map(({ label, href }) => (
            <span key={label}>, <a href={href} className={manLink}>{label.toLowerCase()}</a></span>
          ))}
        </p>
      </ManSection>
    </div>
  );
}
