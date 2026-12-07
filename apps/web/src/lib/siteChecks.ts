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

export function describeDelivery(headers: Headers | null): CheckResult {
  const region = headers?.get("x-vercel-id")?.split("::")[0];
  const cache = headers?.get("x-vercel-cache")?.toUpperCase();
  const cached = cache === "HIT" || cache === "PRERENDER" || cache === "STALE";

  if (region) {
    return {
      value: cached ? "Pre-built and cached" : "Pre-built page",
      detail: `Served from the ${region.toUpperCase()} edge location`,
    };
  }

  return { value: "Pre-built page", detail: "No server work is needed to show it" };
}
