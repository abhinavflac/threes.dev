"use client";

import { ReactNode, useRef } from "react";
import gsap from "gsap";

export function GsapFillButton({
  href,
  children,
  className = ""
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  const fillRef = useRef<HTMLSpanElement | null>(null);

  const animateFill = (scaleX: number) => {
    if (!fillRef.current) return;

    gsap.to(fillRef.current, {
      scaleX,
      duration: 0.55,
      ease: "power3.out"
    });
  };

  return (
    <a
      href={href}
      className={`gsap-fill-button group relative isolate overflow-hidden bg-white text-black ${className}`}
      onMouseEnter={() => animateFill(1)}
      onMouseLeave={() => animateFill(0)}
      onFocus={() => animateFill(1)}
      onBlur={() => animateFill(0)}
    >
      <span
        ref={fillRef}
        aria-hidden="true"
        className="absolute -inset-y-px -left-px z-0 w-[calc(100%+2px)] origin-left scale-x-0 bg-violet"
      />
      <span className="gsap-fill-button-content relative z-10 flex w-full items-center justify-between gap-8">
        {children}
      </span>
    </a>
  );
}
