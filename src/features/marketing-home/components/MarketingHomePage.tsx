import { GlobalRevealEffects } from "../../../components/animation/GlobalRevealEffects";
import { SiteFooter } from "../../../components/layout/SiteFooter";
import { SiteHeader } from "../../../components/layout/SiteHeader";
import { RailDivider } from "../../../components/ui/RailDivider";
import { ContactSection } from "./ContactSection";
import { HeroSection } from "./HeroSection";
import { MarqueeBand } from "./MarqueeBand";
import { PrinciplesSection } from "./PrinciplesSection";
import { ServicesSection } from "./ServicesSection";
import { SystemsSection } from "./SystemsSection";
import { WorkSection } from "./WorkSection";

export function MarketingHomePage() {
  return (
    <main className="site-shell bg-ink text-white">
      <GlobalRevealEffects />
      <SiteHeader />
      <HeroSection />
      <MarqueeBand />
      <ServicesSection />
      <RailDivider />
      <WorkSection />
      <RailDivider />
      <SystemsSection />
      <RailDivider />
      <PrinciplesSection />
      <RailDivider />
      <ContactSection />
      <RailDivider />
      <SiteFooter />
    </main>
  );
}
