import type { CSSProperties } from "react";
import Image from "next/image";

export const footerHoverGradients = {
  lavenderPink: "linear-gradient(90deg, #c7b8f5, #f3b5d2)",
  pinkBlueLTR: "linear-gradient(270deg, #f3b5d2, #afcdf6)",
  mintPeach: "linear-gradient(90deg, #a7eadc, #f5b6a6)",
  mintLavenderRTL: "linear-gradient(270deg, #a7eadc, #c7b8f5)",
  mintBlueRTL: "linear-gradient(270deg, #a7eadc, #afcdf6)",
  lavenderPeach: "linear-gradient(90deg, #c7b8f5, #f5b6a6)",
  bluePeach: "linear-gradient(90deg, #afcdf6, #f5b6a6)",
  lavenderPinkRTL: "linear-gradient(270deg, #c7b8f5, #f3b5d2)",
  pinkMint: "linear-gradient(90deg, #f3b5d2, #a7eadc)",
  warmPinkRTL: "linear-gradient(270deg, #f6d1ac, #f3b5d2)",
  mintBlue: "linear-gradient(90deg, #a7eadc, #afcdf6)",
  blueAmber: "linear-gradient(90deg, #afcdf6, #f6d1ac)",
  mintAmber: "linear-gradient(90deg, #d4f3e6, #ffd4b3)",
  pinkMintAlt: "linear-gradient(90deg, #f3b5d2, #a7eadc)",
  lavenderAmber: "linear-gradient(90deg, #c7b8f5, #f6d1ac)"
} as const;

export type FooterHoverGradient = keyof typeof footerHoverGradients;

function hoverStyle(gradient: FooterHoverGradient): CSSProperties {
  return { "--footer-hover-gradient": footerHoverGradients[gradient] } as CSSProperties;
}

export function FooterHoverOverlay({ gradient }: { gradient: FooterHoverGradient }) {
  return (
    <span className="footer-hover-overlay" style={hoverStyle(gradient)} aria-hidden="true">
      <span className="footer-hover-brick" />
      <Image
        src="/home/visuals/noise.webp"
        className="footer-hover-noise"
        alt=""
        fill
        sizes="12rem"
      />
      <Image
        src="/home/visuals/noise.webp"
        className="footer-hover-noise"
        alt=""
        fill
        sizes="12rem"
      />
      <Image
        src="/home/visuals/noise.webp"
        className="footer-hover-noise footer-hover-noise-soft"
        alt=""
        fill
        sizes="12rem"
      />
    </span>
  );
}
