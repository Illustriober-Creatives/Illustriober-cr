"use client";

import { Check } from "lucide-react";
import { useEffect, useState } from "react";
import {
  type CheckResult,
  describeDelivery,
  describeSecurity,
  describeSpeed,
  findSecurityHeaders,
  getLoadTimeMs,
  timingsBelongToPage,
} from "@/lib/siteChecks";
import styles from "./home.module.css";

type Row = { label: string; result: CheckResult | null };

const LABELS = ["Performance", "Scalability", "Security"] as const;
const STEP_MS = 520;

async function readHeaders(): Promise<Headers | null> {
  try {
    const response = await fetch(window.location.pathname, { method: "HEAD", credentials: "same-origin" });
    return response.headers;
  } catch {
    return null;
  }
}

function whenLoaded(): Promise<void> {
  if (document.readyState === "complete") return Promise.resolve();
  return new Promise((resolve) => window.addEventListener("load", () => resolve(), { once: true }));
}

async function runChecks(): Promise<CheckResult[]> {
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  const ownTimings = timingsBelongToPage(entry, window.location.pathname, performance.now());

  await whenLoaded();
  // loadEventEnd is only filled in once the load handlers have returned.
  await new Promise((resolve) => window.setTimeout(resolve, 0));

  const headers = await readHeaders();
  const firstPaint = performance.getEntriesByName("first-contentful-paint")[0];
  const speed = ownTimings
    ? describeSpeed(firstPaint ? Math.round(firstPaint.startTime) : null, getLoadTimeMs(entry))
    : { value: "Not measured", detail: "You arrived from another page. Reload to time this one." };

  return [
    speed,
    describeDelivery(headers),
    describeSecurity(window.location.protocol, headers ? findSecurityHeaders(headers) : null),
  ];
}

export function SiteCheckPanel() {
  const [rows, setRows] = useState<Row[]>(LABELS.map((label) => ({ label, result: null })));

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    runChecks().then((results) => {
      if (cancelled) return;
      results.forEach((result, index) => {
        const reveal = () => setRows((current) => current.map((row, i) => (i === index ? { ...row, result } : row)));
        if (reduceMotion) reveal();
        else timers.push(window.setTimeout(reveal, index * STEP_MS));
      });
    });

    return () => {
      cancelled = true;
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const done = rows.every((row) => row.result !== null);

  return (
    <section aria-busy={!done} aria-labelledby="site-check-title" className={styles.check}>
      <h2 className={styles.checkTitle} id="site-check-title">This page, checked just now</h2>
      <ul className={styles.checkRows}>
        {rows.map(({ label, result }) => (
          <li className={styles.checkRow} data-state={result ? "done" : "checking"} key={label}>
            <span aria-hidden="true" className={styles.checkStatus}>
              {result ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : null}
            </span>
            <span className={styles.checkLabel}>{label}</span>
            <span className={styles.checkValue}>{result ? result.value : "Checking…"}</span>
            <span className={styles.checkDetail}>{result ? result.detail : " "}</span>
          </li>
        ))}
      </ul>
      <p className={styles.checkNote}>Timings from this page load in your browser. Delivery and security from a fresh request to this page.</p>
    </section>
  );
}
