import { CharacterFlickerText } from "../../../components/animation/CharacterFlickerText";
import { FrameCorners } from "../../../components/ui/FrameCorners";
import { services } from "../content/marketing-content";
import type { Service } from "../types";

function ServicePanel({ service }: { service: Service }) {
  return (
    <article className="service-grid-cell group reveal min-h-[8.75rem] px-4 py-5 transition duration-300 hover:bg-white/[0.018] sm:min-h-[9.5rem] md:px-6 md:py-6 xl:min-h-[10rem] xl:px-7">
      <div>
        <h3 className="text-[1.05rem] font-semibold leading-[1.08] tracking-[-0.01em] text-white sm:text-[1.2rem] md:text-[1.35rem]">
          {service.name}
        </h3>
        <p className="mt-3 max-w-[18rem] text-sm leading-5 text-muted md:mt-4 md:text-[0.95rem]">
          {service.detail}
        </p>
      </div>
    </article>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="section-grid">
      <div className="relative mx-auto w-[90vw] max-w-[1189px] border-x border-white/10 md:w-[80vw]">
        <FrameCorners />
        <div>
          <div className="reveal border-b border-white/10 px-6 py-14 md:px-10 md:py-20 xl:px-14">
            <p className="max-w-5xl text-[1.65rem] font-normal leading-[1.55] text-muted md:text-[2rem]">
              <CharacterFlickerText
                segments={[
                  { text: "//", className: "mr-3 text-white/25" },
                  { text: "Infrastructure.", className: "font-semibold text-white" },
                  {
                    text: " Built across AI, cloud, and data infrastructure. Production-grade systems engineered for scale.",
                    className: "text-muted"
                  }
                ]}
              />
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServicePanel key={service.name} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
