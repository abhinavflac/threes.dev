import { ArrowRight } from "lucide-react";

import { navItems } from "../../features/marketing-home/content/marketing-content";
import { LogoMark } from "./Brand";

export function SiteHeader() {
  return (
    <nav className="sticky top-0 z-50 border-b border-line bg-[#050505]">
      <div className="nav-grid grid-container flex h-20 items-center justify-between gap-3 sm:gap-6">
        <LogoMark />
        <div className="ml-auto mr-14 hidden items-center justify-end gap-10 text-sm uppercase tracking-normal text-muted md:flex lg:mr-20 xl:mr-24">
          {navItems.map((item) => (
            <button
              key={item}
              type="button"
              className="cursor-default transition hover:text-white"
              aria-disabled="true"
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>
        <a
          href="#contact"
          className="nav-cta group flex shrink-0 items-center gap-2 border border-white/18 px-3 py-2 text-xs transition hover:border-violet hover:text-violet sm:px-4 sm:text-sm"
        >
          Start a system
          <ArrowRight size={15} className="transition group-hover:translate-x-1" />
        </a>
      </div>
    </nav>
  );
}
