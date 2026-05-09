import { CharacterFlickerText } from "../../../components/animation/CharacterFlickerText";
import { FrameCorners } from "../../../components/ui/FrameCorners";
import Image from "next/image";
import { philosophyItems } from "../content/marketing-content";

export function PrinciplesSection() {
  return (
    <section id="principles" className="section-grid scroll-mt-20 py-0">
      <div className="relative mx-auto w-[90vw] max-w-[1189px] border-x border-white/10 md:w-[80vw]">
        <FrameCorners />
        <div className="w-full border-b border-white/10 px-6 py-12 md:px-12">
          <h2 className="font-mono text-base font-medium text-white sm:text-xl lg:text-2xl">
            <CharacterFlickerText
              segments={[
                { text: "//", className: "mr-4 tracking-[-0.3em] text-muted" },
                { text: "Operating philosophy", className: "inline-block tracking-tighter" }
              ]}
            />
          </h2>
        </div>
        <div className="grid lg:min-h-[34rem] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="grid border-b border-white/10 lg:grid-rows-4 lg:border-b-0 lg:border-r">
            {philosophyItems.map((item) => (
              <article
                key={item.title}
                className="reveal grid min-h-[8.5rem] grid-cols-[5rem_1fr] items-center border-b border-white/10 px-6 py-6 last:border-b-0 md:grid-cols-[10rem_1fr] md:px-9 lg:min-h-0"
              >
                <div className="text-5xl font-semibold leading-none text-white md:text-6xl">
                  {item.index}
                </div>
                <div>
                  <h3 className="text-xl font-semibold leading-tight text-white">{item.title}</h3>
                  <p className="mt-2 max-w-md text-base leading-6 text-muted">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="relative min-h-[28rem] overflow-hidden bg-[#08060d] px-8 py-10 md:px-12 md:py-12 lg:min-h-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_10%,rgba(118,222,200,0.26),transparent_34rem),linear-gradient(135deg,rgba(14,48,43,0.72),rgba(5,5,5,0.92)_64%)]" />
            <Image
              src="/home/visuals/noise.webp"
              alt=""
              aria-hidden="true"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35 mix-blend-overlay"
            />
            <div className="relative z-10 flex h-full min-h-[23rem] flex-col items-start justify-center lg:min-h-0">
              <p className="mb-7 flex items-center gap-3 text-sm text-[#96919d]">
                <span className="h-2 w-2 bg-[#76DEC8]" />
                Three developers / Infinite systems
              </p>
              <h3 className="max-w-xl text-[3.6rem] font-semibold leading-[0.91] tracking-[-0.01em] text-white md:text-[4.6rem] lg:text-[clamp(3.9rem,4.5vw,4.9rem)]">
                No agencies.
                <span className="block text-[#76DEC8]">Just</span>
                <span className="block text-[#76DEC8]">engineers.</span>
              </h3>
              <p className="mt-8 max-w-[30rem] text-base leading-7 text-[#aaa4ad] md:text-lg">
                Senior builders operating across AI, cloud, data, and scalable product systems.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
