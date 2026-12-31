import type { Lang } from "@/site.config";
import { TERNROLL_URL } from "./ternroll-host";
import { TINCAN_URL } from "./tincan-host";

export type ProjectCategory = "Public" | "Hardware" | "Private";

export type Project = {
  slug: string;
  name: string;
  category: ProjectCategory;
  description: string;
  /** Short copy for the projects selected for the home page. */
  short?: string;
  href: string;
  repo?: string;
  older?: boolean;
  /** Link from the site, but leave out of discovery feeds and structured data. */
  siteOnly?: boolean;
  stats: { label: string; value: string }[];
};

const github = "https://github.com/bilalyazicioglu";

export function projectsFor(lang: Lang): Project[] {
  const tr = lang === "tr";
  const language = tr ? "Dil" : "Language";
  return [
    {
      slug: "tincan",
      name: "tincan",
      category: "Public",
      short: tr
        ? "Rust ile yazdığım, terminalde çalışan eşler arası sesli ve yazılı sohbet uygulaması."
        : "Peer-to-peer voice and text chat for the terminal, written in Rust.",
      description: tr
        ? "tincan’ı geliştiriyor ve bakımını yapıyorum. Odayı açan kişi katılımcı listesini ve yazılı sohbeti yönetiyor. Ses için her katılımcı Opus paketlerini QUIC üzerinden diğerlerine gönderiyor. Doğrudan bağlantı kurulamadığında iroh bir aktarıcı kullanabiliyor."
        : "I maintain tincan, a voice and text chat client for the terminal. The person who opens a room coordinates membership and text chat. Peers exchange Opus audio in QUIC datagrams. When a direct connection fails, iroh can use a relay.",
      href: tr ? `${TINCAN_URL}/tr` : TINCAN_URL,
      repo: `${github}/tincan-cli`,
      stats: [
        { label: language, value: "Rust" },
        { label: tr ? "Ağ" : "Transport", value: "iroh / QUIC" },
        { label: tr ? "Ses" : "Audio", value: "Opus" },
      ],
    },
    {
      slug: "ball-balancing-robot",
      name: tr ? "Top dengeleyen robot" : "Ball balancing robot",
      category: "Hardware",
      siteOnly: true,
      description: tr
        ? "Kamera görüntüsüyle bir topu plakanın ortasında tutan üç servolu bir düzenek. Ekip projesinin kontrol döngüsü ve ölçümleri."
        : "A three-servo platform that uses camera feedback to keep a ball centred. Notes on our team’s control loop and measurements.",
      href: "/projects/ball-balancing-robot",
      stats: [],
    },
    {
      slug: "yovi",
      name: "YOVI",
      category: "Public",
      short: tr
        ? "Oviedo’da ekipçe geliştirdiğimiz strateji oyunu. Rust tarafında oyun kuralları ve botlar üzerinde çalıştım."
        : "A strategy game we built in Oviedo. I worked on the game rules and bots in Rust.",
      description: tr
        ? "Universidad de Oviedo’daki yazılım mimarisi dersinde ekipçe geliştirdiğimiz strateji oyunu. Rust oyun motorundaki kurallar ve botlar üzerinde çalıştım. Botlardan biri hamle seçmek için Monte Carlo ağaç araması kullanıyor."
        : "A team project for our software architecture course at Universidad de Oviedo. I worked on the rules and bots in the Rust game engine, including a bot that uses Monte Carlo tree search to choose a move.",
      href: "https://github.com/Arquisoft/yovi_en1b",
      stats: [
        { label: tr ? "Oyun motoru" : "Engine", value: "Rust" },
        { label: tr ? "Arayüz" : "Interface", value: "React" },
      ],
    },
    {
      slug: "portfolio",
      name: "bilalyazicioglu.com",
      category: "Public",
      short: tr
        ? "Ev sunucum ve Prometheus’un topladığı canlı ölçümler."
        : "My homelab, with live metrics from Prometheus.",
      description: tr
        ? "Bu siteyi İstanbul’daki ev sunucumda Docker ile çalıştırıyorum. Türkçe ve İngilizce blog yazıları MDX dosyalarında duruyor. Siteyi tarayıcıdan ya da curl ile gezebilirsin."
        : "I run this site in Docker on a small server at home in Istanbul. The blog stores English and Turkish posts in MDX files. You can browse the site from a web browser or with curl.",
      href: "/infra",
      repo: `${github}/bilalyazicioglu.com`,
      stats: [
        { label: tr ? "Uygulama" : "App", value: "Next.js" },
        { label: tr ? "İzleme" : "Monitoring", value: "Prometheus, Loki, Grafana" },
      ],
    },
    {
      slug: "linux-fault-recovery",
      name: "linux-fault-recovery",
      category: "Public",
      description: tr
        ? "Marmara’daki işletim sistemleri dersi için C ile yazılmış bir süreç gözetmeni ve durum kaydetme kütüphanesi. Gözetmen, çöken ya da yanıt vermeyen işçi süreçlerini son geçerli kayıtlarından yeniden başlatıyor. Ders projesinin deposu arşivlendi."
        : "A Linux process supervisor and checkpoint library for an operating systems course at Marmara. The supervisor detects crashes and missed heartbeats, then restarts workers from their last valid checkpoint. The course repository is archived.",
      href: `${github}/linux-fault-recovery`,
      stats: [{ label: language, value: "C" }],
    },
    {
      slug: "keepsake",
      name: "Keepsake",
      category: "Public",
      description: tr
        ? "Fotoğraf, müzik ve videolar için kendi sunucunda çalıştırabileceğin bir medya arşivi. Go servisi dosya yüklemelerini yönetiyor, FFmpeg videoları HLS yayınına hazırlıyor."
        : "A self-hosted library for photos, music and video. A Go service handles resumable uploads and uses FFmpeg to prepare video for HLS playback.",
      href: `${github}/keepsake`,
      stats: [{ label: tr ? "Uygulama" : "Stack", value: "Go, React, FFmpeg" }],
    },
    {
      slug: "ternroll",
      name: "Ternroll",
      category: "Public",
      description: tr
        ? "Xteink X4 e-kitap okuyucusu için tuşlarla oynanan bir bulmaca. Tarayıcıda da oynanabiliyor."
        : "A block-rolling puzzle for the buttons on an Xteink X4 e-reader. There’s a playable browser version too.",
      href: TERNROLL_URL,
      repo: `${github}/ternroll`,
      stats: [],
    },
    {
      slug: "arpoly",
      name: "ARpoly",
      category: "Private",
      description: tr
        ? "Telefonla çekilen görüntülerden üç boyutlu model oluşturma ve modeli tarayıcıda gerçek ölçekte gösterme üzerine bir çalışma. Restoran menüsünde QR kodla açılan bir yemek modeli bunun bir örneği."
        : "Work on reconstructing 3D models from phone footage and viewing them at scale in a mobile browser. One use was a restaurant menu where guests could scan a QR code to see a dish on the table.",
      href: "https://arpoly.com",
      stats: [{ label: tr ? "Biçimler" : "Formats", value: "GLB, USDZ" }],
    },
    {
      slug: "cashcard-backend",
      name: "CashCard Backend",
      category: "Public",
      older: true,
      description: tr ? "Java ve Spring Boot ile REST API alıştırması." : "A REST API exercise in Java and Spring Boot.",
      href: `${github}/CashCard-Backend`,
      stats: [],
    },
    {
      slug: "moneyhandler",
      name: "moneyhandler",
      category: "Public",
      older: true,
      description: tr ? "Python ve SQLite ile kişisel bütçe takibi." : "A personal finance tracker in Python and SQLite.",
      href: `${github}/moneyhandler`,
      stats: [],
    },
    {
      slug: "community-portal",
      name: "Community Portal",
      category: "Public",
      older: true,
      description: tr ? "TypeScript arayüzü ve Go API’si olan topluluk portalı." : "A community portal with a TypeScript interface and a Go API.",
      href: `${github}/Community-Portal-`,
      stats: [],
    },
    {
      slug: "currency-converter",
      name: "Currency Converter",
      category: "Public",
      older: true,
      description: tr ? "Go ve Bubble Tea ile terminalde döviz çevirici." : "A terminal currency converter in Go and Bubble Tea.",
      href: `${github}/Currency-converter`,
      stats: [],
    },
  ];
}

export const projects = projectsFor("en");
export const homeProjects = (items: Project[]) => items.filter((item) => item.short && !item.older && !item.siteOnly);
export const listedProjects = (items: Project[]) => items.filter((item) => !item.siteOnly);
