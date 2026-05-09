"use client";

import { useEffect } from "react";

type Cleanup = () => void;

export function GlobalRevealEffects() {
  useEffect(() => {
    const cleanups: Cleanup[] = [mountScrollFlickerReveals(), mountRandomGridFlickers()];

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}

function mountScrollFlickerReveals(): Cleanup {
  const animated = uniqueElements([
    ...Array.from(document.querySelectorAll<HTMLElement>(".reveal")),
    ...Array.from(document.querySelectorAll<HTMLElement>(".hero-copy")),
    ...Array.from(document.querySelectorAll<HTMLElement>(".stagger-flicker"))
  ]).filter((element) => element.offsetParent !== null);

  if (animated.length === 0) {
    return noop;
  }

  animated.forEach((element) => {
    element.dataset.siteFlickerReveal = "pending";
    element.style.opacity = "0";
  });

  if (prefersReducedMotion()) {
    animated.forEach((element) => revealImmediately(element));
    return noop;
  }

  let observer: IntersectionObserver | null = null;

  const reveal = (element: HTMLElement) => {
    observer?.unobserve(element);

    const index = Number(element.dataset.siteFlickerIndex ?? "0");
    flickerElement(element, {
      delay: Math.min(index * 55, 420),
      scale: hasInteractiveChild(element)
    });
  };

  if (!("IntersectionObserver" in window)) {
    animated.forEach((element) => revealImmediately(element));
    return noop;
  }

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target as HTMLElement);
      });
    },
    { root: null, threshold: 0.01, rootMargin: "0px 0px -8% 0px" }
  );

  animated.forEach((element, index) => {
    element.dataset.siteFlickerIndex = String(index % 8);
    if (isInViewport(element)) {
      window.requestAnimationFrame(() => reveal(element));
    } else {
      observer.observe(element);
    }
  });

  return () => observer?.disconnect();
}

function mountRandomGridFlickers(): Cleanup {
  if (prefersReducedMotion()) {
    return noop;
  }

  const tiles = Array.from(document.querySelectorAll<HTMLElement>(".outer")).filter(
    (tile) => tile.offsetParent !== null
  );

  if (tiles.length === 0) {
    return noop;
  }

  let stopped = false;
  const timers = new Set<number>();

  const schedule = () => {
    const timer = window.setTimeout(
      () => {
        timers.delete(timer);

        if (stopped) return;

        if (document.hidden) {
          schedule();
          return;
        }

        const amount = Math.min(3, Math.max(1, Math.floor(Math.random() * 4)));
        const shuffled = [...tiles].sort(() => Math.random() - 0.5).slice(0, amount);

        shuffled.forEach((tile, index) => {
          flickerElement(tile, { delay: index * 120, subtle: true, fast: true });
        });

        schedule();
      },
      1800 + Math.random() * 5200
    );

    timers.add(timer);
  };

  schedule();

  return () => {
    stopped = true;
    timers.forEach((timer) => window.clearTimeout(timer));
  };
}

function flickerElement(
  element: HTMLElement,
  options: { delay?: number; scale?: boolean; subtle?: boolean; fast?: boolean } = {}
) {
  const { delay = 0, scale = false, subtle = false, fast = false } = options;
  const duration = fast ? 260 : 380;
  const minOpacity = subtle ? 0.35 : 0;
  const keyframes: Keyframe[] = [
    { opacity: minOpacity, transform: scale ? "scale(.985)" : undefined },
    { opacity: 0.2, transform: scale ? "scale(.99)" : undefined, offset: 0.18 },
    { opacity: 0.85, transform: scale ? "scale(1.01)" : undefined, offset: 0.3 },
    { opacity: 0.12, transform: scale ? "scale(.985)" : undefined, offset: 0.44 },
    { opacity: 0.95, transform: scale ? "scale(1.018)" : undefined, offset: 0.58 },
    { opacity: 0.36, transform: scale ? "scale(.996)" : undefined, offset: 0.72 },
    { opacity: 1, transform: scale ? "scale(1)" : undefined }
  ];

  element.style.opacity = String(minOpacity);
  element.style.willChange = scale ? "opacity, transform" : "opacity";

  if (typeof element.animate !== "function") {
    revealImmediately(element);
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
    element.style.transform = "";
    element.style.willChange = "";
  };
}

function hasInteractiveChild(element: HTMLElement) {
  return Boolean(element.querySelector("a, button, input, textarea, select"));
}

function revealImmediately(element: HTMLElement) {
  element.style.opacity = "1";
  element.style.transform = "";
}

function uniqueElements(elements: HTMLElement[]) {
  return Array.from(new Set(elements)).filter((element) => element.isConnected);
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function isInViewport(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;
  const viewportWidth = window.innerWidth || document.documentElement.clientWidth;

  return (
    rect.bottom >= 0 && rect.right >= 0 && rect.top <= viewportHeight && rect.left <= viewportWidth
  );
}

function noop() {}
