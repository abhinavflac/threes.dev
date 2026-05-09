import { CharacterFlickerText } from "../../../components/animation/CharacterFlickerText";
import { FrameCorners } from "../../../components/ui/FrameCorners";
import Image from "next/image";
import { releases } from "../content/marketing-content";
import type { Release } from "../types";
import { ProjectArchitectureVisual, ProjectPipelineVisual } from "../visuals/WorkProjectVisuals";

function ProjectFeatureRow({ project, index }: { project: Release; index: number }) {
  const text = (
    <div
      className={`flex flex-col justify-center px-6 py-10 md:px-10 ${
        index % 2 === 1 ? "lg:col-start-2" : ""
      }`}
    >
      <h3 className="sr-only">{project.title}</h3>
      <p aria-hidden="true" className="stagger-flicker text-balance text-xl leading-[1.4]">
        <span className="mr-3 font-mono tracking-[-0.2em] text-muted">//</span>
        <span className="font-semibold text-white">{project.title}.</span>{" "}
        <span className="font-normal text-muted">{project.body}</span>
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2">
        <span className="bg-violet px-3 py-2 text-xs font-semibold uppercase text-black">
          {project.type}
        </span>
        <span className="border border-white/14 px-3 py-2 text-xs uppercase text-muted">
          {project.date}
        </span>
        {project.stack.map((item) => (
          <span
            key={item}
            className="border border-white/14 px-3 py-2 text-xs uppercase text-white/75"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );

  const visual = (
    <div
      className={`flex items-center border-t border-white/10 px-4 py-6 md:px-6 ${
        index % 2 === 1 ? "lg:col-start-1" : ""
      } lg:border-t-0`}
    >
      {project.visual === "dashboard" ? (
        <Image
          src="/www/features/dashboard.png"
          alt={project.title}
          width={1844}
          height={925}
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="w-full rounded-sm border border-white/10"
        />
      ) : project.visual === "pipeline" ? (
        <ProjectPipelineVisual />
      ) : project.visual === "architecture" ? (
        <ProjectArchitectureVisual />
      ) : null}
    </div>
  );

  return (
    <article className="relative grid grid-cols-1 border-b border-white/10 lg:grid-flow-dense lg:grid-cols-2 lg:after:pointer-events-none lg:after:absolute lg:after:inset-y-0 lg:after:left-1/2 lg:after:w-px lg:after:-translate-x-1/2 lg:after:bg-white/10">
      {text}
      {visual}
    </article>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="section-grid scroll-mt-20 py-0">
      <div className="relative mx-auto flex w-[90vw] max-w-[1189px] flex-col items-center justify-start border-x border-white/10 md:w-[80vw]">
        <FrameCorners />
        <div className="w-full border-b border-white/10 px-6 py-12 md:px-12">
          <h2 className="font-mono text-base font-medium text-white sm:text-xl lg:text-2xl">
            <CharacterFlickerText
              segments={[
                { text: "//", className: "mr-4 tracking-[-0.3em] text-muted" },
                { text: "Engineering releases", className: "inline-block tracking-tighter" }
              ]}
            />
          </h2>
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[10rem] w-[90vw] max-w-[1189px] flex-col justify-center border-x border-b border-white/10 py-16 md:w-[80vw] md:py-20">
        <FrameCorners top={false} />
        <div className="relative z-10 flex w-full flex-col items-start gap-1 px-6 text-white md:px-12">
          <h2 className="max-w-[62rem] text-balance text-2xl font-normal leading-tight text-muted md:text-3xl">
            <CharacterFlickerText
              segments={[
                { text: "Case studies presented as technical reports:", className: "text-white" },
                {
                  text: " concise, measurable, and built for production reality.",
                  className: "text-muted"
                }
              ]}
            />
          </h2>
        </div>
      </div>

      <div className="relative mx-auto w-[90vw] max-w-[1189px] border-x border-white/10 md:w-[80vw]">
        <FrameCorners top={false} />
        <div>
          {releases.map((release, index) => (
            <ProjectFeatureRow key={release.title} project={release} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
