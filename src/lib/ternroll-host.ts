import { siteConfig } from "@/site.config";

/**
 * Ternroll, a block-rolling puzzle for the Xteink X4, has its browser demo on
 * a subdomain served by this same app: the proxy rewrites
 * ternroll.<domain>/ to the self-contained page in public/ternroll/, and
 * /ternroll on the main domain 301s here.
 */
export const TERNROLL_URL = `https://ternroll.${new URL(siteConfig.url).host}`;

/** The demo, one standalone HTML file — public/ has no directory indexes. */
export const TERNROLL_PAGE = "/ternroll/index.html";

const TERNROLL_HOST = new URL(TERNROLL_URL).host;

/**
 * Whether a request arrived for Ternroll's subdomain. `ternroll.localhost`
 * stands in for it in development, as tincan.localhost does for tincan.
 */
export function isTernrollHost(hostHeader: string | null): boolean {
  const host = (hostHeader ?? "").toLowerCase().split(":")[0];
  return host === TERNROLL_HOST || host === "ternroll.localhost";
}
