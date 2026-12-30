// Only list a commit here once it is an ancestor of torvalds/linux master.
// Patches still under review are not listed; the page links to lore instead.
export const mainlinePatches = [
  { sha: "0aed540213bb", title: "Bluetooth: btusb: free skb and setup packet of deferred TX URBs" },
  { sha: "d82cbb102729", title: "Bluetooth: btusb: use dev_kfree_skb_any() for deferred TX URBs" },
  { sha: "bf93be237fda", title: "nfc: nfcmrvl: free skb on nfcmrvl_usb_nci_send() errors" },
  { sha: "301cd3d24c24", title: "nfc: nfcmrvl: drop tx_in_flight when URB submission fails" },
];

export const kernelReviews = [
  { role: "Reviewed-by", message: "20261217061852.95594-1", title: "DVB-T support for the RTL-SDR Blog V4L" },
  { role: "Tested-by", message: "20261215085340.39986-1", title: "Checking register writes in rtl2832_sdr_set_adc()" },
];

export const mergedPullRequests = [
  {
    name: "Telegraf",
    id: "telegraf",
    repo: "influxdata/telegraf",
    pulls: [
      { number: 20420, en: "Support a proxy for OAuth2 token requests in the secret store.", tr: "OAuth2 belirteç isteklerine vekil sunucu desteği." },
      { number: 20332, en: "Escape quotes and backslashes in Loki field values.", tr: "Loki alan değerlerinde tırnak ve ters eğik çizgileri kaçış dizileriyle yazma." },
      { number: 20341, en: "Compile Loki label name regular expressions once.", tr: "Loki etiket adlarını denetleyen düzenli ifadeleri bir kez derleme." },
      { number: 20190, en: "Add bearer token authentication to the Loki output.", tr: "Loki çıktısına bearer token ile kimlik doğrulama desteği." },
      { number: 20092, en: "Report dropped metrics after permanent PostgreSQL write errors.", tr: "Kalıcı PostgreSQL yazma hatalarında kaybolan ölçümleri raporlama." },
    ],
  },
  {
    name: "Grafana Operator",
    id: "grafana-operator",
    repo: "grafana/grafana-operator",
    pulls: [
      { number: 3044, en: "Keep NotificationPolicy routes in a deterministic order.", tr: "NotificationPolicy rotalarını tutarlı bir sırada tutma." },
    ],
  },
  {
    name: "OpenTelemetry Collector Contrib",
    id: "opentelemetry",
    repo: "open-telemetry/opentelemetry-collector-contrib",
    pulls: [
      { number: 53505, en: "Use the client ID read from a file for the OAuth2 JWT subject.", tr: "OAuth2 JWT’sindeki sub alanı için dosyadan okunan istemci kimliğini kullanma." },
    ],
  },
  {
    name: "Bothy",
    id: "bothy",
    repo: "bothy-sync/bothy",
    pulls: [
      { number: 116, en: "Start the Node.js bindings with put, get and sync.", tr: "Node.js bağlayıcılarına put, get ve sync işlevlerini ekleme." },
      { number: 119, en: "Add patch, delete, list and collections, with a CLI interoperability test.", tr: "patch, delete, list ve koleksiyon desteği ile CLI uyumluluk testi." },
    ],
  },
  {
    name: "instagram-cli",
    id: "instagram-cli",
    repo: "supreme-gg-gg/instagram-cli",
    pulls: [
      { number: 388, en: "Send files by dragging them into the terminal chat input.", tr: "Sohbet satırına sürükleyip bırakarak dosya gönderme." },
    ],
  },
];

export const githubReview = {
  title: "OpenTelemetry Collector Contrib #53046",
  href: "https://github.com/open-telemetry/opentelemetry-collector-contrib/pull/53046#discussion_r4958531399",
};

export const kernelCommit = (sha: string) => `https://git.kernel.org/torvalds/c/${sha}`;

const author = "ahmetbilalyazicioglu@gmail.com";
export const lore = (message: string) => `https://lore.kernel.org/all/${message}-${author}/`;
/** Every message I sent to the kernel lists, so patches under review need no list here. */
export const loreSearch = `https://lore.kernel.org/all/?q=f:${author}`;

export const pullRequest = (repo: string, number: number) =>
  `https://github.com/${repo}/pull/${number}`;
