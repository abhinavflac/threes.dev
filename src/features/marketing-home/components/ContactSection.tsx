import { CharacterFlickerText } from "../../../components/animation/CharacterFlickerText";
import { FrameCorners } from "../../../components/ui/FrameCorners";

export function ContactSection() {
  return (
    <section id="contact" className="contact-section section-grid scroll-mt-20 py-0">
      <div className="contact-frame">
        <FrameCorners />
        <div className="contact-heading-bar">
          <h2 className="font-mono text-base font-medium text-white sm:text-xl lg:text-2xl">
            <CharacterFlickerText
              segments={[
                { text: "//", className: "mr-4 tracking-[-0.3em] text-muted" },
                { text: "Get in touch", className: "inline-block tracking-tighter" }
              ]}
            />
          </h2>
        </div>

        <div className="contact-intro-band">
          <div className="contact-intro-copy">
            <h3>
              <CharacterFlickerText
                segments={[
                  { text: "Ready to bring your ideas to life?", className: "text-white" },
                  {
                    text: " Whether you're working on AI projects, data products, or creative tech concepts, we're always open to collaborate and talk shop.",
                    className: "text-muted"
                  }
                ]}
              />
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
