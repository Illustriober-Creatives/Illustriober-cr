/**
 * Pure helpers behind the home page "This page, checked just now" panel.
 * Every value shown there comes from the visitor's own browser: nothing is invented.
 */

type NavigationTiming = Pick<PerformanceNavigationTiming, "startTime" | "loadEventEnd" | "domContentLoadedEventEnd">;

export type CheckResult = { value: string; detail: string };

const SECURITY_HEADERS: ReadonlyArray<[header: string, label: string]> = [
  ["strict-transport-security", "HSTS"],
  ["content-security-policy", "Content policy"],
  ["x-content-type-options", "No-sniff"],
  ["x-frame-options", "Frame guard"],
  ["referrer-policy", "Referrer policy"],
  ["permissions-policy", "Permissions policy"],
  ["cross-origin-opener-policy", "Window isolation"],
];

export function getLoadTimeMs(entry: NavigationTiming | undefined): number | null {
  if (!entry) return null;
  const end = entry.loadEventEnd > 0 ? entry.loadEventEnd : entry.domContentLoadedEventEnd;
  if (end <= 0) return null;
  return Math.round(end - entry.startTime);
}

/** How long after the load event the panel may still claim the browser's timings as its own. */
export const FRESH_TIMING_WINDOW_MS = 3000;

/**
 * Browser load timings describe the first document the tab loaded. They belong to this page only if
 * that document was this page and the panel is reading them right after it loaded, not after the
 * visitor navigated around the site and came back.
 */
export function timingsBelongToPage(
  entry: Pick<PerformanceNavigationTiming, "name" | "loadEventEnd"> | undefined,
  pathname: string,
  nowMs: number,
): boolean {
  if (!entry || new URL(entry.name).pathname !== pathname) return false;
  return entry.loadEventEnd === 0 || nowMs - entry.loadEventEnd < FRESH_TIMING_WINDOW_MS;
}

export function formatLoadTime(ms: number): string {
  const seconds = ms / 1000;
  return `${seconds < 10 ? seconds.toFixed(2) : seconds.toFixed(1)} s`;
}

export function describeSpeed(firstPaintMs: number | null, loadMs: number | null): CheckResult {
  if (firstPaintMs !== null) {
    const detail = loadMs === null
      ? "Measured on your device and connection"
      : `Fully loaded in ${formatLoadTime(loadMs)} on your device and connection`;
    return { value: `On screen in ${formatLoadTime(firstPaintMs)}`, detail };
  }
  if (loadMs !== null) return { value: `Loaded in ${formatLoadTime(loadMs)}`, detail: "Measured on your device and connection" };
  return { value: "Not measured", detail: "This browser does not report load timing" };
}

export function findSecurityHeaders(headers: Headers): string[] {
  return SECURITY_HEADERS.filter(([header]) => headers.has(header)).map(([, label]) => label);
}

export function describeSecurity(protocol: string, found: string[] | null): CheckResult {
  const value = protocol === "https:" ? "Encrypted connection" : "Not encrypted (local preview)";
  if (found === null) return { value, detail: "Security headers could not be read" };
  const noun = found.length === 1 ? "header" : "headers";
  const list = found.length > 0 ? `: ${found.join(", ")}` : "";
  return { value, detail: `${found.length} security ${noun} sent${list}` };
}

const CACHED = new Set(["HIT", "PRERENDER", "STALE"]);

export function describeDelivery(headers: Headers | null): CheckResult {
  if (!headers) return { value: "Not confirmed", detail: "Delivery headers could not be read" };

  const region = headers.get("x-vercel-id")?.split("::")[0];
  const cached = CACHED.has(headers.get("x-vercel-cache")?.toUpperCase() ?? "");
  const prebuilt = cached || headers.has("x-nextjs-prerender");

  const value = cached ? "Pre-built and cached" : prebuilt ? "Pre-built page" : "Rendered on request";
  const detail = region
    ? `Served from the ${region.toUpperCase()} edge location`
    : prebuilt
      ? "No server work is needed to show it"
      : "The server generated this response";

  return { value, detail };
}
