"use client";

import { useCallback, useEffect, useState, type FocusEvent, type PointerEvent, type ReactNode } from "react";
import Figure from "@/components/ui/Figure";
import Rich from "@/components/ui/Rich";
import { tx } from "@/lib/sanity/tx";
import type { Photo } from "@/lib/data";
import styles from "./Reviews.module.css";

type Review = { quote: string; names: string };

type ReviewsProps = {
  reviews: readonly Review[];
  /** the dictionary path of the list, for the editor's markers: "home.kindWords" */
  path: string;
  /** with a photograph: the words over it, the arrows and "1 / 3" at its foot */
  photo?: Photo;
  previousLabel?: string;
  nextLabel?: string;
  label?: ReactNode;
};

/** How long each review stays before the next one fades in. */
const HOLD_MS = 6000;

/**
 * Client reviews, one at a time, in the same place: the review fades out
 * as the next fades in, and the next comes by itself after a pause. Set
 * plain (centred on the page) or over one fixed photograph, with an arrow
 * either side and the number between them.
 */
export default function Reviews({ reviews, path, photo, previousLabel, nextLabel, label }: ReviewsProps) {
  const count = reviews.length;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((step: number) => setCurrent((index) => (index + step + count) % count), [count]);

  useEffect(() => {
    if (paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => go(1), HOLD_MS);
    return () => window.clearTimeout(timer);
  }, [current, paused, count, go]);

  const slides = (
    <div className={styles.stack}>
      {reviews.map((review, index) => (
        <figure
          key={index}
          className={`${styles.slide} ${index === current ? styles.active : ""}`}
          aria-hidden={index !== current}
        >
          <blockquote className={styles.quote} {...tx(`${path}.i${index}.quote`)}>
            <p>
              {"\u201C"}
              <Rich text={review.quote} />
              {"\u201D"}
            </p>
          </blockquote>
          <figcaption className={styles.names} {...tx(`${path}.i${index}.names`)}>
            <Rich text={review.names} />
          </figcaption>
        </figure>
      ))}
    </div>
  );

  /* Held still under a mouse or for a keyboard reader only: a finger has no
     "leave", so a tap on a phone would stop the reviews for good. */
  const pause = {
    onPointerEnter: (event: PointerEvent) => {
      if (event.pointerType === "mouse") setPaused(true);
    },
    onPointerLeave: () => setPaused(false),
    onFocus: (event: FocusEvent) => {
      if (event.target.matches(":focus-visible")) setPaused(true);
    },
    onBlur: () => setPaused(false),
  };

  if (!photo) {
    return (
      <div className={styles.plain} {...pause}>
        {label}
        {slides}
      </div>
    );
  }

  return (
    <div className={styles.framed} {...pause}>
      <Figure photo={photo} ratio={0.62} mobileRatio={0.57} sizes="(max-width: 860px) 100vw, 560px" className={styles.figure} />
      <div className={styles.over}>
        {slides}
        <div className={styles.controls}>
          <button type="button" className={styles.arrow} onClick={() => go(-1)} aria-label={previousLabel}>
            <Arrow flip />
          </button>
          <p className={styles.count} aria-live="polite">
            {current + 1} / {count}
          </p>
          <button type="button" className={styles.arrow} onClick={() => go(1)} aria-label={nextLabel}>
            <Arrow />
          </button>
        </div>
      </div>
    </div>
  );
}

/** A long, fine arrow, as drawn in the reference. */
function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      width="44"
      height="14"
      viewBox="0 0 44 14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <path d="M0 7h42M36 1l6 6-6 6" />
    </svg>
  );
}
