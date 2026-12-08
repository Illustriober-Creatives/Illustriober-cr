"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import styles from "./home.module.css";

const PHRASES = ["websites.", "web apps.", "mobile apps.", "dashboards."] as const;
const LONGEST = PHRASES.reduce((a, b) => (b.length > a.length ? b : a));
const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 2600;
const GAP_MS = 280;

type Phase = "typing" | "holding" | "deleting";

/**
 * "We build websites." with the last word typed in and out.
 * Server render and reduced motion show the full first phrase; the h1 label always reads the whole list.
 */
export function TypedServices({ className }: { className?: string }) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState<number>(PHRASES[0].length);
  const [phase, setPhase] = useState<Phase>("holding");
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const phrase = PHRASES[index];

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;

    let delay: number;
    let step: () => void;

    if (phase === "typing") {
      delay = TYPE_MS;
      step = count < phrase.length ? () => setCount((c) => c + 1) : () => setPhase("holding");
    } else if (phase === "holding") {
      delay = HOLD_MS;
      step = () => setPhase("deleting");
    } else if (count > 0) {
      delay = DELETE_MS;
      step = () => setCount((c) => c - 1);
    } else {
      delay = GAP_MS;
      step = () => {
        setIndex((i) => (i + 1) % PHRASES.length);
        setPhase("typing");
      };
    }

    const timer = window.setTimeout(step, delay);
    return () => window.clearTimeout(timer);
  }, [count, paused, phase, phrase.length, reduceMotion]);

  const label = paused ? "Resume headline animation" : "Pause headline animation";

  return (
    <div className={styles.typedShell}>
      <h1 aria-label="We build websites, web apps, mobile apps and dashboards." className={className}>
        <span aria-hidden="true" className={styles.heroLine}>We build</span>
        <span aria-hidden="true" className={styles.typedSlot}>
          <span className={styles.typedSizer}>{LONGEST}</span>
          <span className={styles.typedLive}>
            {reduceMotion ? PHRASES[0] : phrase.slice(0, count)}
            <span className={styles.typedCaret} data-blink={phase === "holding" && !paused} />
          </span>
        </span>
      </h1>
      {!reduceMotion && (
        <button
          aria-label={label}
          aria-pressed={paused}
          className={styles.typedControl}
          onClick={() => setPaused((p) => !p)}
          title={label}
          type="button"
        >
          {paused ? <Play aria-hidden="true" className="h-3.5 w-3.5" /> : <Pause aria-hidden="true" className="h-3.5 w-3.5" />}
        </button>
      )}
    </div>
  );
}
