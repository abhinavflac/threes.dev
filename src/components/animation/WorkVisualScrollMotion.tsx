"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(MotionPathPlugin, ScrollTrigger);

type WorkVisualScrollMotionProps = {
  children: ReactNode;
  className?: string;
};

type PausableSvg = SVGSVGElement & {
  pauseAnimations?: () => void;
};

export function WorkVisualScrollMotion({ children, className = "" }: WorkVisualScrollMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const motionDisabled = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svgs = Array.from(root.querySelectorAll("svg")) as PausableSvg[];

    svgs.forEach((svg) => {
      try {
        svg.pauseAnimations?.();
      } catch {
        // Some browsers expose SVG animation controls inconsistently.
      }
    });

    if (motionDisabled) {
      return undefined;
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "none"
        },
        scrollTrigger: {
          trigger: root,
          start: "top 86%",
          end: "top 38%",
          scrub: 0.18
        }
      });

      const architectureFlowPath = root.querySelector<SVGPathElement>(".architecture-flow-path");
      const architectureDashedPath = root.querySelector<SVGPathElement>(
        ".architecture-dashed-path"
      );
      const architectureNodes = Array.from(
        root.querySelectorAll<SVGGElement>(".architecture-node")
      );
      const architectureNodeBars = Array.from(
        root.querySelectorAll<SVGRectElement>(".architecture-node-bar")
      );
      const architecturePrimaryDot = root.querySelector<SVGCircleElement>(
        ".architecture-flow-dot-primary"
      );
      const architectureSecondaryDot = root.querySelector<SVGCircleElement>(
        ".architecture-flow-dot-secondary"
      );

      if (architectureFlowPath) {
        const pathLength = architectureFlowPath.getTotalLength();

        gsap.set(architectureFlowPath, {
          opacity: 0.28,
          strokeDasharray: pathLength,
          strokeDashoffset: pathLength
        });

        timeline.to(
          architectureFlowPath,
          {
            opacity: 1,
            strokeDashoffset: 0,
            duration: 0.58
          },
          0
        );

        if (architecturePrimaryDot) {
          gsap.set(architecturePrimaryDot, {
            autoAlpha: 0.22
          });

          timeline.to(
            architecturePrimaryDot,
            {
              autoAlpha: 1,
              duration: 0.58,
              motionPath: {
                align: architectureFlowPath,
                alignOrigin: [0.5, 0.5],
                path: architectureFlowPath
              }
            },
            0
          );
        }
      }

      if (architectureDashedPath) {
        gsap.set(architectureDashedPath, {
          opacity: 0.16,
          strokeDashoffset: 72
        });

        timeline.to(
          architectureDashedPath,
          {
            opacity: 0.9,
            strokeDashoffset: 0,
            duration: 0.58
          },
          0.1
        );

        if (architectureSecondaryDot) {
          gsap.set(architectureSecondaryDot, {
            autoAlpha: 0.18
          });

          timeline.to(
            architectureSecondaryDot,
            {
              autoAlpha: 0.9,
              duration: 0.54,
              motionPath: {
                align: architectureDashedPath,
                alignOrigin: [0.5, 0.5],
                path: architectureDashedPath
              }
            },
            0.12
          );
        }
      }

      if (architectureNodes.length > 0) {
        gsap.set(architectureNodes, {
          autoAlpha: 0.2,
          scale: 0.88,
          transformOrigin: "center center"
        });

        timeline.to(
          architectureNodes,
          {
            autoAlpha: 1,
            duration: 0.28,
            scale: 1,
            stagger: 0.06
          },
          0.16
        );
      }

      if (architectureNodeBars.length > 0) {
        architectureNodeBars.forEach((bar) => {
          bar.dataset.motionWidth = bar.getAttribute("width") ?? "0";
        });

        gsap.set(architectureNodeBars, {
          attr: {
            width: 2
          },
          autoAlpha: 0.28
        });

        timeline.to(
          architectureNodeBars,
          {
            autoAlpha: 1,
            duration: 0.32,
            attr: {
              width: (_index, target: SVGRectElement) => target.dataset.motionWidth ?? "0"
            },
            stagger: 0.045
          },
          0.26
        );
      }

      const dataDots = Array.from(root.querySelectorAll<SVGRectElement>(".data-event-dot"));
      const dataLinks = Array.from(root.querySelectorAll<SVGPathElement>(".data-plane-link"));
      const dataTransformFills = Array.from(
        root.querySelectorAll<SVGRectElement>(".data-transform-fill")
      );
      const dataTableRows = Array.from(root.querySelectorAll<SVGRectElement>(".data-table-row"));
      const dataDashboardBars = Array.from(
        root.querySelectorAll<SVGRectElement>(".data-dashboard-bar")
      );

      if (dataDots.length > 0) {
        gsap.set(dataDots, {
          autoAlpha: 0.18,
          scale: 0.58,
          transformOrigin: "center center"
        });

        timeline.to(
          dataDots,
          {
            autoAlpha: 1,
            duration: 0.34,
            scale: 1,
            stagger: {
              amount: 0.28,
              from: "start"
            }
          },
          0
        );
      }

      if (dataLinks.length > 0) {
        gsap.set(dataLinks, {
          opacity: 0.12,
          strokeDashoffset: 80
        });

        timeline.to(
          dataLinks,
          {
            opacity: 1,
            duration: 0.44,
            stagger: 0.055,
            strokeDashoffset: 0
          },
          0.18
        );
      }

      if (dataTransformFills.length > 0) {
        dataTransformFills.forEach((fill) => {
          fill.dataset.motionWidth = fill.getAttribute("width") ?? "0";
        });

        gsap.set(dataTransformFills, {
          attr: {
            width: 2
          },
          autoAlpha: 0.25
        });

        timeline.to(
          dataTransformFills,
          {
            autoAlpha: 1,
            duration: 0.36,
            attr: {
              width: (_index, target: SVGRectElement) => target.dataset.motionWidth ?? "0"
            },
            stagger: 0.08
          },
          0.32
        );
      }

      if (dataTableRows.length > 0) {
        dataTableRows.forEach((row) => {
          row.dataset.motionWidth = row.getAttribute("width") ?? "0";
        });

        gsap.set(dataTableRows, {
          attr: {
            width: 2
          },
          autoAlpha: 0.22
        });

        timeline.to(
          dataTableRows,
          {
            autoAlpha: 1,
            duration: 0.36,
            attr: {
              width: (_index, target: SVGRectElement) => target.dataset.motionWidth ?? "0"
            },
            stagger: 0.045
          },
          0.48
        );
      }

      if (dataDashboardBars.length > 0) {
        dataDashboardBars.forEach((bar) => {
          const y = Number(bar.getAttribute("y") ?? 0);
          const height = Number(bar.getAttribute("height") ?? 0);

          bar.dataset.motionY = String(y);
          bar.dataset.motionHeight = String(height);
          bar.dataset.motionBaseY = String(y + height);
        });

        gsap.set(dataDashboardBars, {
          attr: {
            height: 0,
            y: (_index, target: SVGRectElement) => target.dataset.motionBaseY ?? "0"
          },
          autoAlpha: 0.22
        });

        timeline.to(
          dataDashboardBars,
          {
            autoAlpha: 1,
            duration: 0.42,
            attr: {
              height: (_index, target: SVGRectElement) => target.dataset.motionHeight ?? "0",
              y: (_index, target: SVGRectElement) => target.dataset.motionY ?? "0"
            },
            stagger: 0.045
          },
          0.58
        );
      }
    }, root);

    ScrollTrigger.refresh();

    return () => {
      context.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className={`scroll-triggered-motion ${className}`}>
      {children}
    </div>
  );
}
