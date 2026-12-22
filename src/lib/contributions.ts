// Keep the terminal and HTML editions in sync without querying upstream on each visit.
export const kernelPatches = [
  {
    tree: "bluetooth-next",
    repository: "bluetooth/bluetooth-next",
    patches: [
      {
        sha: "0aed540213bb",
        title: "Bluetooth: btusb: free skb and setup packet of deferred TX URBs",
        summary: "The driver dropped queued USB requests on shutdown but kept their buffers. After ten Bluetooth toggles on my ThinkPad T480, kmemleak reported 30 leaked objects before the fix and none after.",
        test: "Tested the close path with KASAN, kmemleak and lockdep.",
        thread: "179606880899.3991376.17081504395699932788",
      },
      {
        sha: "b4ce41ecea0b",
        title: "Bluetooth: btusb: use dev_kfree_skb_any() for deferred TX URBs",
        summary: "The same cleanup runs on resume, sometimes with interrupts disabled. Use a helper that can safely free the buffer in either context.",
        test: "Compile tested only, with W=1 and sparse.",
        thread: "179667900764.271656.10466163023371668185",
      },
    ],
  },
  {
    tree: "net-next",
    repository: "netdev/net-next",
    patches: [
      {
        sha: "bf93be237fda",
        title: "nfc: nfcmrvl: free skb on nfcmrvl_usb_nci_send() errors",
        summary: "Free the packet on all three USB send error paths in the Marvell NFC driver. If submission fails, the completion handler never runs.",
        test: "Compile tested only, with W=1 and sparse.",
        thread: "179770141149.2409742.4235688582541279012",
      },
      {
        sha: "301cd3d24c24",
        title: "nfc: nfcmrvl: drop tx_in_flight when URB submission fails",
        summary: "Undo the in-flight count on a failed submission so an idle NFC adapter can still suspend.",
        test: "Compile tested only, with W=1 and sparse.",
        thread: "179770141149.2409742.4235688582541279012",
      },
    ],
  },
];

export const mergedPullRequests = [
  {
    name: "Telegraf",
    id: "telegraf",
    repo: "influxdata/telegraf",
    pulls: [
      { number: 20420, summary: "Support a proxy for OAuth2 token requests in the secret store." },
      { number: 20332, summary: "Escape quotes and backslashes in Loki field values." },
      { number: 20341, summary: "Compile Loki label name regular expressions once." },
      { number: 20190, summary: "Add bearer token authentication to the Loki output." },
      { number: 20092, summary: "Report dropped metrics after permanent PostgreSQL write errors." },
    ],
  },
  {
    name: "Grafana Operator",
    id: "grafana-operator",
    repo: "grafana/grafana-operator",
    pulls: [
      { number: 3044, summary: "Keep NotificationPolicy routes in a deterministic order." },
    ],
  },
  {
    name: "Bothy",
    id: "bothy",
    repo: "bothy-sync/bothy",
    pulls: [
      { number: 116, summary: "Start the Node.js bindings with put, get and sync." },
      { number: 119, summary: "Add patch, delete and list operations and test the bindings against the CLI." },
    ],
  },
  {
    name: "instagram-cli",
    id: "instagram-cli",
    repo: "supreme-gg-gg/instagram-cli",
    pulls: [
      { number: 388, summary: "Send files by dragging them into the terminal chat input." },
    ],
  },
];

export const kernelCommit = (repository: string, sha: string) =>
  `https://git.kernel.org/${repository}/c/${sha}`;

export const pullRequest = (repo: string, number: number) =>
  `https://github.com/${repo}/pull/${number}`;
