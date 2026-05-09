import { ArrowRight, Terminal } from "lucide-react";
import Image from "next/image";

import { TypewriterWord } from "../../../components/animation/TypewriterWord";
import { BrandName } from "../../../components/layout/Brand";
import { GsapFillButton } from "../../../components/ui/GsapFillButton";
import { HeroBackgroundGrid } from "../visuals/HeroBackgroundGrid";

export function HeroSection() {
  return (
    <section className="hero-section section-grid relative overflow-hidden">
      <HeroBackgroundGrid />
      <div className="grid-container grid min-h-[calc(100svh-5rem)] grid-cols-1 items-center gap-10 py-14 sm:py-16 md:grid-cols-12 md:py-20">
        <div className="relative z-10 md:col-span-12">
          <h1 className="hero-copy hero-title editorial-title text-[clamp(2.55rem,11vw,3.35rem)] sm:text-7xl md:text-[5rem] xl:text-[5.8rem] 2xl:text-[7rem] 3xl:text-[8rem]">
            Systems made <br /> for{" "}
            <TypewriterWord
              words={["intelligence.", "automation.", "agents.", "scale."]}
              className="hero-typewriter-word"
            />
          </h1>
          <div className="hero-copy mt-8 grid gap-8 md:grid-cols-[1fr_0.85fr]">
            <p className="hero-lede max-w-2xl text-[clamp(1.05rem,5.2vw,1.25rem)] leading-[1.45] text-[#c7c7c7] md:text-2xl md:leading-9">
              <BrandName /> builds production-grade AI systems, cloud infrastructure, automation,
              and scalable software architecture for teams that need precision over noise.
            </p>
          </div>
          <div className="hero-copy hero-actions mt-10 flex flex-col gap-4 sm:flex-row">
            <GsapFillButton
              href="#contact"
              className="hero-primary-cta inline-flex w-full items-center justify-between gap-4 px-4 py-4 text-sm sm:w-auto sm:gap-8 sm:px-5 sm:text-base"
            >
              <span className="flex items-center gap-3">
                <Terminal size={18} />
                build --with threes
              </span>
              <ArrowRight size={17} className="transition group-hover:translate-x-1" />
            </GsapFillButton>
            <a
              href="#work"
              className="hero-secondary-cta group inline-flex w-full items-center justify-center gap-3 border border-white/18 px-4 py-4 text-sm text-white/85 transition hover:border-white hover:text-white sm:w-auto sm:px-5 sm:text-base"
            >
              <span className="hero-secondary-label">View engineering releases</span>
              <ArrowRight
                size={16}
                className="hero-secondary-arrow transition group-hover:translate-x-1"
              />
              <span className="hero-button-hover" aria-hidden="true">
                <span />
                <Image src="/home/visuals/noise.webp" alt="" fill sizes="12rem" />
                <Image src="/home/visuals/noise.webp" alt="" fill sizes="12rem" />
                <Image src="/home/visuals/noise.webp" alt="" fill sizes="12rem" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
