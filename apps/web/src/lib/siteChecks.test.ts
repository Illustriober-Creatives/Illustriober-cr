import { describe, expect, it } from "vitest";
import {
  describeDelivery,
  describeSecurity,
  describeSpeed,
  findSecurityHeaders,
  formatLoadTime,
  getLoadTimeMs,
  timingsBelongToPage,
} from "./siteChecks";

describe("getLoadTimeMs", () => {
  it("uses loadEventEnd when the load event has finished", () => {
    expect(getLoadTimeMs({ startTime: 0, loadEventEnd: 412, domContentLoadedEventEnd: 300 })).toBe(412);
  });

  it("falls back to DOMContentLoaded while the load event is still pending", () => {
    expect(getLoadTimeMs({ startTime: 0, loadEventEnd: 0, domContentLoadedEventEnd: 300 })).toBe(300);
  });

  it("returns null when the browser reports nothing usable", () => {
    expect(getLoadTimeMs(undefined)).toBeNull();
    expect(getLoadTimeMs({ startTime: 0, loadEventEnd: 0, domContentLoadedEventEnd: 0 })).toBeNull();
  });
});

describe("formatLoadTime", () => {
  it("shows seconds with two decimals under ten seconds", () => {
    expect(formatLoadTime(412)).toBe("0.41 s");
    expect(formatLoadTime(1999)).toBe("2.00 s");
  });

  it("shows one decimal for slow loads", () => {
    expect(formatLoadTime(12_340)).toBe("12.3 s");
  });
});

describe("findSecurityHeaders", () => {
  it("lists only the security headers that are present, in a fixed order", () => {
    const headers = new Headers({
      "referrer-policy": "strict-origin-when-cross-origin",
      "x-content-type-options": "nosniff",
      "strict-transport-security": "max-age=63072000",
      "content-type": "text/html",
    });

    expect(findSecurityHeaders(headers)).toEqual(["HSTS", "No-sniff", "Referrer policy"]);
  });

  it("returns an empty list when none are sent", () => {
    expect(findSecurityHeaders(new Headers())).toEqual([]);
  });
});

describe("describeSecurity", () => {
  it("reports an encrypted connection and the header count", () => {
    expect(describeSecurity("https:", ["HSTS", "No-sniff"])).toEqual({
      value: "Encrypted connection",
      detail: "2 security headers sent: HSTS, No-sniff",
    });
  });

  it("is honest about an unencrypted local preview", () => {
    expect(describeSecurity("http:", ["No-sniff"])).toEqual({
      value: "Not encrypted (local preview)",
      detail: "1 security header sent: No-sniff",
    });
  });

  it("says so when the headers could not be read", () => {
    expect(describeSecurity("https:", null).detail).toBe("Security headers could not be read");
  });
});

describe("describeDelivery", () => {
  it("names the edge location and cache hit when Vercel reports them", () => {
    const headers = new Headers({ "x-vercel-id": "fra1::iad1::abc-123", "x-vercel-cache": "HIT" });

    expect(describeDelivery(headers)).toEqual({
      value: "Pre-built and cached",
      detail: "Served from the FRA1 edge location",
    });
  });

  it("does not claim a pre-built page on an edge cache miss without other evidence", () => {
    const headers = new Headers({ "x-vercel-id": "fra1::abc", "x-vercel-cache": "MISS" });

    expect(describeDelivery(headers)).toEqual({
      value: "Rendered on request",
      detail: "Served from the FRA1 edge location",
    });
  });

  it("uses the Next.js prerender header as evidence outside Vercel", () => {
    expect(describeDelivery(new Headers({ "x-nextjs-prerender": "1" }))).toEqual({
      value: "Pre-built page",
      detail: "No server work is needed to show it",
    });
  });

  it("says the page was rendered on request when nothing shows it was pre-built", () => {
    expect(describeDelivery(new Headers())).toEqual({
      value: "Rendered on request",
      detail: "The server generated this response",
    });
  });

  it("says so when the headers could not be read", () => {
    expect(describeDelivery(null)).toEqual({
      value: "Not confirmed",
      detail: "Delivery headers could not be read",
    });
  });
});

describe("describeSpeed", () => {
  it("leads with first paint when the browser reports it", () => {
    expect(describeSpeed(420, 1900)).toEqual({
      value: "On screen in 0.42 s",
      detail: "Fully loaded in 1.90 s on your device and connection",
    });
  });

  it("falls back to the full load time", () => {
    expect(describeSpeed(null, 1900)).toEqual({
      value: "Loaded in 1.90 s",
      detail: "Measured on your device and connection",
    });
  });

  it("says so when nothing was measured", () => {
    expect(describeSpeed(null, null).value).toBe("Not measured");
  });
});

describe("timingsBelongToPage", () => {
  const entry = { name: "https://illustriober.com/", loadEventEnd: 900 };

  it("accepts the tab's own load of this page, read just after it finished", () => {
    expect(timingsBelongToPage(entry, "/", 1500)).toBe(true);
  });

  it("accepts it while the load event is still pending", () => {
    expect(timingsBelongToPage({ ...entry, loadEventEnd: 0 }, "/", 400)).toBe(true);
  });

  it("rejects timings from another page the tab loaded first", () => {
    expect(timingsBelongToPage({ ...entry, name: "https://illustriober.com/work" }, "/", 1500)).toBe(false);
  });

  it("rejects stale timings when the visitor comes back to this page later", () => {
    expect(timingsBelongToPage(entry, "/", 60_000)).toBe(false);
  });

  it("rejects a missing entry", () => {
    expect(timingsBelongToPage(undefined, "/", 100)).toBe(false);
  });
});
