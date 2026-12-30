import { TINCAN_URL } from "./lib/tincan-host";

export type Lang = "en" | "tr";

export type SiteLink = {
  label: string;
  href: string;
};

// Keep a single introduction for the linked page, metadata and plain-text terminal.
function bio(...parts: (string | SiteLink)[]) {
  return {
    bioParts: parts,
    bio: parts.map((part) => typeof part === "string" ? part : part.label).join(""),
  };
}

export const profile = {
  en: {
    role: "Linux and systems software",
    ...bio(
      "I work on Linux and systems software. I maintain ",
      { label: "tincan", href: TINCAN_URL },
      " and contribute to the ",
      { label: "Linux kernel", href: "/open-source#linux" },
      " and other open-source projects. I study computer engineering at Marmara University in Istanbul.",
    ),
    upstream: "Linux driver fixes, patch reviews and contributions to Telegraf, Grafana Operator and OpenTelemetry.",
  },
  tr: {
    role: "Linux ve sistem yazılımları",
    ...bio(
      "Linux ve sistem yazılımları üzerine çalışıyorum. ",
      { label: "tincan", href: `${TINCAN_URL}/tr` },
      "’ın bakımını üstleniyorum, ",
      { label: "Linux çekirdeğine", href: "/tr/open-source#linux" },
      " ve diğer açık kaynak projelere katkıda bulunuyorum. İstanbul’da Marmara Üniversitesi’nde bilgisayar mühendisliği okuyorum.",
    ),
    upstream: "Linux sürücülerine gönderdiğim düzeltmeler, yama incelemeleri ve Telegraf, Grafana Operator ile OpenTelemetry’ye katkılarım.",
  },
};

export type SiteConfig = {
  name: string;
  /** Short display name used for the big hero headline on the homepage. */
  heroName: string;
  alternateNames: string[];
  url: string;
  role: string;
  bio: string;
  location: string;
  email: string;
  githubUsername: string;
  avatarUrl: string;
  /** Hero portrait on the home page — local copy of the GitHub profile picture. */
  heroAvatarUrl: string;
  resumeUrl: string;
  socials: SiteLink[];
};

/**
 * Edit this single file to personalize the site — every page
 * (home, about, projects, blog chrome) reads from here.
 */
export const siteConfig: SiteConfig = {
  name: "Bilal Yazıcıoğlu",
  heroName: "Bilal Yazicioglu",
  alternateNames: [
    "Ahmet Bilal Yazıcıoğlu",
    "Bilal Yazicioglu",
    "Ahmet Bilal Yazicioglu",
    "A. Bilal Yazıcıoğlu",
  ],
  url: "https://bilalyazicioglu.com",
  role: profile.en.role,
  bio: profile.en.bio,
  location: "Istanbul, TR",
  email: "ahmetbilalyazicioglu@gmail.com",
  githubUsername: "bilalyazicioglu",
  avatarUrl: "/icon.png",
  heroAvatarUrl: "/github-avatar.png",
  resumeUrl: "/resume.pdf",
  socials: [
    { label: "GitHub", href: "https://github.com/bilalyazicioglu" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bilal-yazicioglu/" },
    { label: "Email", href: "mailto:ahmetbilalyazicioglu@gmail.com" },
  ],
};
