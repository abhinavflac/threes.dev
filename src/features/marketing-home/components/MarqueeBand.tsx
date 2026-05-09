import { marqueeItems } from "../content/marketing-content";

export function MarqueeBand() {
  return (
    <div className="border-y border-white/10 bg-[#070707] py-4">
      <div className="soft-mask overflow-hidden">
        <div className="marquee-track gap-10 text-xs uppercase text-muted">
          {Array.from({ length: 2 }).map((_, loop) => (
            <div key={loop} className="flex gap-10">
              {marqueeItems.map((item) => (
                <span key={`${item}-${loop}`} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 bg-violet" />
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
