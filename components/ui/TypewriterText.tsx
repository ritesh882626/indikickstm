"use client";

import { useEffect, useMemo, useState } from "react";

type TypewriterTextProps = {
  phrases: string[];
  speed?: number;
  deleteSpeed?: number;
  delay?: number;
  className?: string;
};

export default function TypewriterText({
  phrases,
  speed = 70,
  deleteSpeed = 38,
  delay = 1200,
  className = "",
}: TypewriterTextProps) {
  const safePhrases = useMemo(
    () => (phrases.length ? phrases : ["Own Your Walk."]),
    [phrases]
  );
  const [mounted, setMounted] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setVisibleChars(safePhrases[0].length);
      return undefined;
    }

    const phrase = safePhrases[phraseIndex];
    const complete = visibleChars === phrase.length;
    const empty = visibleChars === 0;
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && complete) {
      timeout = setTimeout(() => setDeleting(true), delay);
    } else if (deleting && empty) {
      timeout = setTimeout(() => {
        setDeleting(false);
        setPhraseIndex((current) => (current + 1) % safePhrases.length);
      }, 220);
    } else {
      timeout = setTimeout(
        () => setVisibleChars((count) => count + (deleting ? -1 : 1)),
        deleting ? deleteSpeed : speed
      );
    }

    return () => clearTimeout(timeout);
  }, [
    delay,
    deleteSpeed,
    deleting,
    mounted,
    phraseIndex,
    safePhrases,
    speed,
    visibleChars,
  ]);

  const currentPhrase = mounted ? safePhrases[phraseIndex] : safePhrases[0];
  const text = mounted ? currentPhrase.slice(0, visibleChars) : safePhrases[0];

  return (
    <span className={className} aria-label={currentPhrase}>
      {text || "\u00A0"}
      <span aria-hidden="true" className="type-caret">
        |
      </span>
    </span>
  );
}
