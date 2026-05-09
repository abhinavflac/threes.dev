"use client";

import { CSSProperties, useEffect, useMemo, useState } from "react";

type TypewriterWordProps = {
  words: string[];
  className?: string;
  typeSpeed?: number;
  eraseSpeed?: number;
  holdMs?: number;
  gapMs?: number;
};

type TypewriterPhase = "typing" | "holding" | "deleting";

export function TypewriterWord({
  words,
  className = "",
  typeSpeed = 76,
  eraseSpeed = 42,
  holdMs = 1350,
  gapMs = 240
}: TypewriterWordProps) {
  const safeWords = useMemo(() => words.filter((word) => word.trim().length > 0), [words]);
  const [wordIndex, setWordIndex] = useState(0);
  const [visibleLength, setVisibleLength] = useState(0);
  const [phase, setPhase] = useState<TypewriterPhase>("typing");

  const currentWord = safeWords[wordIndex] ?? "";
  const currentCharacters = useMemo(() => Array.from(currentWord), [currentWord]);
  const visibleText = currentCharacters.slice(0, visibleLength).join("");
  const longestWord = safeWords.reduce((longest, word) => {
    return Array.from(word).length > Array.from(longest).length ? word : longest;
  }, safeWords[0] ?? "");
  const longestWordLength = Math.max(1, ...safeWords.map((word) => Array.from(word).length));

  useEffect(() => {
    if (safeWords.length === 0) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduceMotion.matches) {
      const frame = window.requestAnimationFrame(() => {
        setWordIndex(0);
        setVisibleLength(Array.from(safeWords[0]).length);
        setPhase("holding");
      });

      return () => window.cancelAnimationFrame(frame);
    }

    const timeout = window.setTimeout(
      () => {
        if (phase === "typing") {
          if (visibleLength < currentCharacters.length) {
            setVisibleLength((length) => length + 1);
          } else {
            setPhase("holding");
          }

          return;
        }

        if (phase === "holding") {
          setPhase("deleting");
          return;
        }

        if (visibleLength > 0) {
          setVisibleLength((length) => Math.max(0, length - 1));
          return;
        }

        setWordIndex((index) => (index + 1) % safeWords.length);
        setPhase("typing");
      },
      getPhaseDelay(phase, visibleLength, {
        typeSpeed,
        eraseSpeed,
        holdMs,
        gapMs
      })
    );

    return () => window.clearTimeout(timeout);
  }, [currentCharacters, eraseSpeed, gapMs, holdMs, phase, safeWords, typeSpeed, visibleLength]);

  if (safeWords.length === 0) return null;

  return (
    <span
      className={`typewriter-word ${className}`}
      style={{ "--typewriter-width": `${longestWordLength}ch` } as CSSProperties}
      aria-label={currentWord}
    >
      <span className="typewriter-word-measure" aria-hidden="true">
        {longestWord}
      </span>
      <span className="typewriter-word-active" aria-hidden="true">
        <span className="typewriter-word-text">{visibleText}</span>
        <span className="typewriter-caret" />
      </span>
    </span>
  );
}

function getPhaseDelay(
  phase: TypewriterPhase,
  visibleLength: number,
  timing: Pick<TypewriterWordProps, "typeSpeed" | "eraseSpeed" | "holdMs" | "gapMs">
) {
  if (phase === "typing") {
    return timing.typeSpeed ?? 76;
  }

  if (phase === "holding") {
    return timing.holdMs ?? 1350;
  }

  return visibleLength === 0 ? (timing.gapMs ?? 240) : (timing.eraseSpeed ?? 42);
}
