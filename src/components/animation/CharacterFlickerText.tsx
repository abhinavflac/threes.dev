"use client";

import { useEffect, useRef } from "react";

type CharacterFlickerSegment = {
  text: string;
  className?: string;
};

export function CharacterFlickerText({
  segments,
  className = ""
}: {
  segments: CharacterFlickerSegment[];
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const label = segments.map((segment) => segment.text).join("");

  useEffect(() => {
    const target = ref.current;

    if (!target) return;

    const chars = Array.from(target.querySelectorAll<HTMLElement>(".type-flicker-char"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      chars.forEach((char) => {
        char.style.opacity = "1";
      });
      return;
    }

    target.dataset.flickerText = "armed";

    let played = false;
    let observer: IntersectionObserver | null = null;

    const play = () => {
      if (played) return;

      played = true;
      observer?.disconnect();

      chars.forEach((char, index) => {
        flickerElement(char, { delay: Math.min(index * 18, 900), fast: true });
      });
    };

    if (!("IntersectionObserver" in window) || isInViewport(target)) {
      window.requestAnimationFrame(play);
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          play();
        },
        { threshold: 0.01, rootMargin: "0px 0px -10% 0px" }
      );

      observer.observe(target);
    }

    return () => observer?.disconnect();
  }, []);

  return (
    <span ref={ref} className={className} aria-label={label}>
      {segments.map((segment, segmentIndex) => (
        <span key={`${segment.text}-${segmentIndex}`} className={segment.className}>
          {Array.from(segment.text).map((char, charIndex) => (
            <span
              key={`${segmentIndex}-${charIndex}`}
              className="type-flicker-char"
              aria-hidden="true"
            >
              {char === " " ? "\u00a0" : char}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

function flickerElement(element: HTMLElement, options: { delay?: number; fast?: boolean } = {}) {
  const { delay = 0, fast = false } = options;
  const duration = fast ? 260 : 380;
  const minOpacity = 0;
  const keyframes: Keyframe[] = [
    { opacity: minOpacity },
    { opacity: 0.2, offset: 0.18 },
    { opacity: 0.85, offset: 0.3 },
    { opacity: 0.12, offset: 0.44 },
    { opacity: 0.95, offset: 0.58 },
    { opacity: 0.36, offset: 0.72 },
    { opacity: 1 }
  ];

  element.style.opacity = String(minOpacity);
  element.style.willChange = "opacity";

  if (typeof element.animate !== "function") {
    element.style.opacity = "1";
    element.style.willChange = "";
    return;
  }

  const animation = element.animate(keyframes, {
    delay,
    duration,
    easing: "linear",
    fill: "forwards"
  });

  animation.onfinish = () => {
    element.style.opacity = "1";
    element.style.willChange = "";
  };
}

function isInViewport(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const viewportWidth = window.innerWidth || document.documentElement.clientWidth;

  return (
    rect.bottom >= 0 && rect.right >= 0 && rect.top <= viewportHeight && rect.left <= viewportWidth
  );
}
