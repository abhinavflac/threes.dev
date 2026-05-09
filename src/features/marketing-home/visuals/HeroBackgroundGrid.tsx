"use client";

import type { CSSProperties } from "react";
import Image from "next/image";

const overlays = {
  fadeRight: "linear-gradient(to right, rgba(0,0,0,0.9), transparent)",
  fadeLeft: "linear-gradient(to left, rgba(0,0,0,0.9), transparent)",
  centerMask:
    "linear-gradient(to right, rgba(0,0,0,0.85) 0%, transparent 50%, rgba(0,0,0,0.85) 100%)",
  centerDark: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.85) 50%, transparent 100%)",
  edgeMask: "linear-gradient(to right, rgba(0,0,0,0.85), transparent 50%, rgba(0,0,0,0.85))"
} as const;

const spanClass: Record<number, string> = {
  1: "col-span-1",
  2: "col-span-2",
  3: "col-span-3",
  4: "col-span-4",
  5: "col-span-5",
  6: "col-span-6"
};

type TileCell = [span: number, overlay?: string];

type GridLabel = {
  text: string;
  col: number;
  row: number;
};

const desktopBorderCells = [
  // Row 1
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1",
  // Row 2
  "col-span-1 dash-top-solid",
  "col-span-1 dash-top-solid",
  "col-span-1 dash-top-solid",
  "col-span-1 dash-top-solid",
  "col-span-1 dash-top-solid",
  "col-span-1 dash-top-solid",
  "col-span-1 dash-top-right-solid",
  "col-span-1 dash-top-right",
  "col-span-2 dash-top",
  // Row 3
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1",
  "col-span-1 dash-right-solid",
  "col-span-1 dash-top-right",
  "col-span-1 dash-top",
  // Row 4
  "col-span-4",
  "col-span-1",
  "col-span-1 dash-right-solid",
  "col-span-1 dash-top-right",
  "col-span-1 dash-top-right",
  "col-span-2 dash-top",
  // Row 5
  "col-span-6 dash-right-solid",
  "col-span-1 dash-top-right",
  "col-span-1 dash-top-right",
  "col-span-2 dash-top",
  // Row 6
  "col-span-6 dash-right-solid",
  "col-span-1 dash-top-right",
  "col-span-1 dash-top-right",
  "col-span-1 dash-top-right",
  "col-span-1 dash-top",
  // Row 7
  "col-span-5 dash-bottom-solid dash-right-solid",
  "col-span-1 dash-right dash-top-solid",
  "col-span-1 dash-top-right",
  "col-span-3 dash-top",
  // Row 8
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-top-right",
  "col-span-1 dash-top-right",
  "col-span-1 dash-top-right",
  "col-span-2 dash-top"
];

const desktopTiles: TileCell[] = [
  // Row 1
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1, overlays.fadeRight],
  // Row 2
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1, overlays.fadeRight],
  [2, overlays.fadeRight],
  // Row 3
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1, overlays.centerMask],
  [1, overlays.fadeRight],
  // Row 4
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [2, overlays.fadeRight],
  // Row 5
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1, overlays.fadeRight],
  [2, overlays.centerDark],
  // Row 6
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1, overlays.centerDark],
  [1, overlays.edgeMask],
  // Row 7
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1, overlays.fadeRight],
  [3, overlays.centerMask],
  // Row 8
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1],
  [1, overlays.fadeRight]
];

const desktopLabels: GridLabel[] = [
  { text: "AI", col: 9, row: 1 },
  { text: "Cloud", col: 8, row: 3 },
  { text: "Data", col: 7, row: 5 },
  { text: "SaaS", col: 6, row: 7 }
];

const mobileBorderCells = [
  // Row 1
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1 dash-right",
  "col-span-1",
  // Row 2
  "col-span-1 dash-top",
  "col-span-1 dash-top",
  "col-span-1 dash-top",
  "col-span-1 dash-top",
  "col-span-1 dash-top",
  // Row 3-7 (Empty spacing)
  ...(Array(25).fill("col-span-1") as string[]),
  // Row 8
  "col-span-1 dash-top-right",
  "col-span-1 dash-top-right",
  "col-span-1 dash-top-right",
  "col-span-1 dash-top-right",
  "col-span-1 dash-top"
];

function Tile({ span, overlay, pad = "p-3" }: { span: number; overlay: string; pad?: string }) {
  return (
    <div className={`${spanClass[span]} ${pad}`}>
      <div className="outer relative h-full w-full overflow-hidden">
        <div className="hero-tile-base h-full w-full" />

        <Image
          src="/home/visuals/noise.webp"
          className="absolute inset-0 z-10 h-full w-full object-cover mix-blend-overlay pointer-events-none select-none"
          alt=""
          fill
          sizes="18rem"
        />
        <Image
          src="/home/visuals/noise.webp"
          className="absolute inset-0 z-10 h-full w-full object-cover mix-blend-overlay pointer-events-none select-none"
          alt=""
          fill
          sizes="18rem"
        />
        <Image
          src="/home/visuals/noise.webp"
          className="absolute inset-0 z-10 h-full w-full object-cover mix-blend-overlay pointer-events-none select-none opacity-30"
          alt=""
          fill
          sizes="18rem"
        />

        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{ background: overlay } as CSSProperties}
        />
      </div>
    </div>
  );
}

function EmptyGridLabels({ labels }: { labels: GridLabel[] }) {
  return (
    <div className="absolute inset-0 grid h-full w-full grid-cols-10 grid-rows-8 gap-0">
      {labels.map((label) => (
        <div
          key={label.text}
          className="flex items-center justify-center"
          style={{
            gridColumn: label.col,
            gridRow: label.row
          }}
        >
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#C7B8F5]/55">
            {label.text}
          </span>
        </div>
      ))}
    </div>
  );
}

export function HeroBackgroundGrid() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Desktop Grid Layout */}
      <div className="hidden h-full w-full sm:block">
        {/* Layer 1: Border Lines */}
        <div className="absolute inset-0 flex h-full w-full items-center justify-end">
          <div className="grid h-full w-full grid-cols-10 gap-0">
            {desktopBorderCells.map((className, index) => (
              <div key={index} className={className} />
            ))}
          </div>
        </div>

        {/* Layer 2: Visual Tiles */}
        <div className="absolute inset-0 flex h-full w-full items-center justify-end">
          <div className="grid h-full w-full grid-cols-10 gap-0">
            {desktopTiles.map(([span, overlay], index) =>
              overlay ? (
                <Tile key={index} span={span} overlay={overlay} />
              ) : (
                <div key={index} className={spanClass[span]} />
              )
            )}
          </div>
        </div>

        {/* Layer 3: Labels placed in empty grid cells */}
        <EmptyGridLabels labels={desktopLabels} />
      </div>

      {/* Mobile Grid Layout */}
      <div className="block h-full w-full sm:hidden">
        {/* Layer 1: Border Lines */}
        <div className="absolute inset-0 flex h-full w-full items-center justify-end">
          <div className="grid h-full w-full grid-cols-5 grid-rows-8 gap-0">
            {mobileBorderCells.map((className, index) => (
              <div key={index} className={className} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
