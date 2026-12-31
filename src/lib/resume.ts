import type { Lang } from "@/site.config";

export function resume(lang: Lang) {
  const tr = lang === "tr";
  return {
    experience: [
      {
        org: "Kombi Klima Shop",
        role: tr ? "Yazılım geliştirici stajyeri" : "Software developer intern",
        place: tr ? "İstanbul" : "Istanbul, TR",
        period: "2025",
        description: tr
          ? "Java ve Spring Boot ile e-ticaret uygulamasının sipariş işleme kodunu geliştirdim. Stok takibini SQL ile otomatikleştirdim."
          : "I worked on order processing in the shop’s Java and Spring Boot backend and automated inventory tracking with SQL.",
      },
    ],
    education: [
      {
        school: tr ? "Marmara Üniversitesi" : "Marmara University",
        program: tr ? "Bilgisayar Mühendisliği, lisans" : "BSc in Computer Engineering",
        place: tr ? "İstanbul" : "Istanbul, TR",
        period: tr ? "2024 – devam ediyor" : "2024 – present",
      },
      {
        school: tr ? "Marmara Üniversitesi" : "Marmara University",
        program: tr ? "İşletme, yandal" : "Minor in Business Administration",
        place: tr ? "İstanbul" : "Istanbul, TR",
        period: tr ? "2025 – devam ediyor" : "2025 – present",
      },
      {
        school: "Universidad de Oviedo",
        program: tr ? "Erasmus+ değişim dönemi, Bilgisayar Bilimleri" : "Erasmus+ exchange in Computer Science",
        place: tr ? "Oviedo, İspanya" : "Oviedo, Spain",
        period: "2026",
      },
    ],
    skills: {
      [tr ? "Diller" : "Languages"]: ["C", "Rust", "Go"],
      [tr ? "Sistemler ve ağ" : "Systems & networking"]: ["Linux", "TCP/IP", "QUIC", "P2P"],
      [tr ? "Hata ayıklama" : "Systems debugging"]: ["KASAN", "kmemleak", "lockdep", "sparse"],
      [tr ? "Altyapı" : "Infrastructure"]: ["Docker", "Prometheus", "Grafana", "Loki"],
    },
  };
}

export const { skills, education } = resume("en");
