import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";

async function siteWideHeaders() {
  const rules = (await nextConfig.headers?.()) ?? [];
  const rule = rules.find((entry) => entry.source === "/:path*");
  return new Map((rule?.headers ?? []).map(({ key, value }) => [key.toLowerCase(), value]));
}

describe("site-wide security headers", () => {
  it("sends the headers a secure site should send", async () => {
    const headers = await siteWideHeaders();

    expect(headers.get("strict-transport-security")).toBe("max-age=63072000");
    expect(headers.get("x-content-type-options")).toBe("nosniff");
    expect(headers.get("x-frame-options")).toBe("SAMEORIGIN");
    expect(headers.get("referrer-policy")).toBe("strict-origin-when-cross-origin");
    expect(headers.get("permissions-policy")).toContain("camera=()");
    expect(headers.get("cross-origin-opener-policy")).toBe("same-origin");
  });

  it("drops the deprecated XSS auditor header", async () => {
    expect((await siteWideHeaders()).has("x-xss-protection")).toBe(false);
  });

  it("does not advertise the framework", () => {
    expect(nextConfig.poweredByHeader).toBe(false);
  });
});
