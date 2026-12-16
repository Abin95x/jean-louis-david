"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Side-scrolling cards on phones, a grid from `md` up.
 * A small arrow on the edge shows there is more to see: it points right
 * until the last card is in view, then points left to scroll back.
 */
export function CardScroller({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [atEnd, setAtEnd] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function step() {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: atEnd ? -el.scrollWidth : el.clientWidth * 0.85, behavior: "smooth" });
  }

  return (
    <div className="relative mt-10 sm:mt-14">
      <div
        ref={ref}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:scroll-px-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:gap-6"
      >
        {children}
      </div>
      <button
        type="button"
        onClick={step}
        aria-label={atEnd ? "Show previous services" : "Show more services"}
        className={`absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-gold shadow-lg transition-[left,right] md:hidden ${
          atEnd ? "-left-2" : "-right-2"
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={`size-4 transition-transform motion-reduce:transition-none ${atEnd ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m9 6 6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}
