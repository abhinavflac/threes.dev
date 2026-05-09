import { CharacterFlickerText } from "../../../components/animation/CharacterFlickerText";
import { BrandName } from "../../../components/layout/Brand";
import { FrameCorners } from "../../../components/ui/FrameCorners";
import { capabilities } from "../content/marketing-content";
import { SystemArchitectureVisual } from "../visuals/SystemArchitectureVisual";

export function SystemsSection() {
  return (
    <section id="systems" className="section-grid scroll-mt-20 py-0">
      <div className="relative mx-auto w-[90vw] max-w-[1189px] border-x border-white/10 md:w-[80vw]">
        <FrameCorners />
        <div className="w-full border-b border-white/10 px-6 py-12 md:px-12">
          <h2 className="font-mono text-base font-medium text-white sm:text-xl lg:text-2xl">
            <CharacterFlickerText
              segments={[
                { text: "//", className: "mr-4 tracking-[-0.3em] text-muted" },
                { text: "System Architecture", className: "inline-block tracking-tighter" }
              ]}
            />
          </h2>
        </div>
        <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
          <div className="border-b border-white/10 px-6 py-12 md:px-10 lg:border-b-0 lg:border-r xl:px-12">
            <h2 className="stagger-flicker mt-8 max-w-2xl text-balance text-4xl font-normal leading-[1.02] tracking-[-0.01em] md:text-6xl">
              <CharacterFlickerText
                segments={[{ text: "Systems that convert raw signals into decisions." }]}
              />
            </h2>
            <p className="stagger-flicker mt-7 max-w-xl text-base leading-7 text-muted md:text-lg">
              From RAG copilots to ETL pipelines, <BrandName /> designs the connective tissue
              between models, data, infrastructure, and the people who operate them.
            </p>
          </div>
          <div>
            <SystemArchitectureVisual />
          </div>
        </div>
        <div
          className="relative left-1/2 flex h-[100px] w-screen -translate-x-1/2 items-center justify-center border-y border-white/10"
          aria-hidden="true"
        >
          <div className="rail-divider-lines relative h-full w-[90vw] max-w-[1189px] md:w-[80vw]">
            <FrameCorners />
          </div>
        </div>
        <div className="w-full border-b border-white/10 px-6 py-12 md:px-12">
          <h2 className="font-mono text-base font-medium text-white sm:text-xl lg:text-2xl">
            <CharacterFlickerText
              segments={[
                { text: "//", className: "mr-4 tracking-[-0.3em] text-muted" },
                { text: "Technical capabilities", className: "inline-block tracking-tighter" }
              ]}
            />
          </h2>
        </div>
        <div className="capability-band-grid grid grid-cols-2 lg:grid-cols-4">
          {capabilities.map((item) => (
            <div
              key={item}
              className="capability-band-cell stagger-flicker group flex min-h-[5.75rem] flex-col justify-center px-5 transition duration-300 hover:bg-white/[0.018] md:min-h-[6.5rem] md:px-7"
            >
              <span className="max-w-[12rem] text-balance text-base font-semibold leading-[1.08] tracking-[-0.01em] text-white/88 transition group-hover:text-white md:text-xl">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
