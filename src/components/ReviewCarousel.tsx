"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Review = { name: string; text: string };

function ArrowButton({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous review" : "Next review"}
      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ink text-champagne transition-colors hover:bg-latte hover:text-ink"
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`size-4 ${direction === "prev" ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m9 6 6 6-6 6" />
      </svg>
    </button>
  );
}

const INTERVAL_MS = 6000;

function subscribeReducedMotion(onChange: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * One review at a time, advancing every few seconds.
 * It runs only while on screen, pauses while hovered or focused or when the visitor presses pause,
 * and never moves on its own for people who ask for reduced motion.
 * Visitors can also swipe, or pick a review with the dots.
 */
export function ReviewCarousel({ reviews }: { reviews: Review[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [holding, setHolding] = useState(false);
  const [visible, setVisible] = useState(false);
  const reduced = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);
  const playing = visible && !stopped && !holding && !reduced;

  function go(i: number) {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: reduced ? "auto" : "smooth" });
  }

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    // Only rotate while the reviews are on screen.
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 });
    io.observe(el);
    return () => {
      el.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      const el = track.current;
      if (!el) return;
      const next = (index + 1) % reviews.length;
      el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
    }, INTERVAL_MS);
    return () => window.clearTimeout(t);
  }, [playing, index, reviews.length]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Client reviews"
      onMouseEnter={() => setHolding(true)}
      onMouseLeave={() => setHolding(false)}
      onFocus={() => setHolding(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHolding(false);
      }}
      className="min-w-0"
    >
      <div
        ref={track}
        aria-live={playing ? "off" : "polite"}
        className="flex snap-x snap-mandatory items-start overflow-x-auto scrollbar-none"
      >
        {reviews.map((r, i) => (
          <figure
            key={r.name}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${reviews.length}`}
            className="w-full shrink-0 snap-start border-l-2 border-latte pl-5 sm:pl-8"
          >
            <blockquote className="font-display text-xl italic leading-snug text-ink sm:text-2xl">
              “{r.text}”
            </blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-stone">{r.name}, Google review</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3 pl-5 sm:pl-8">
        <ArrowButton direction="prev" onClick={() => go((index - 1 + reviews.length) % reviews.length)} />
        <div className="flex items-center gap-1">
          {reviews.map((r, i) => (
            <button
              key={r.name}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show review ${i + 1} of ${reviews.length}`}
              aria-current={i === index ? "true" : undefined}
              className="flex size-6 items-center justify-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all motion-reduce:transition-none ${
                  i === index ? "w-6 bg-ink" : "w-1.5 bg-ink/25"
                }`}
              />
            </button>
          ))}
        </div>
        <ArrowButton direction="next" onClick={() => go((index + 1) % reviews.length)} />
        {!reduced && (
          <button
            type="button"
            onClick={() => setStopped((s) => !s)}
            className="ml-2 text-sm font-medium text-stone underline underline-offset-4 hover:text-ink"
          >
            {stopped ? "Play" : "Pause"}
          </button>
        )}
      </div>
    </div>
  );
}
