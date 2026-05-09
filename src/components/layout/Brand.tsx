export function BrandName({ className = "" }: { className?: string }) {
  return (
    <span className={`brand-name ${className}`} aria-label="Threes.">
      Threes
      <span className="brand-square-dot" aria-hidden="true" />
    </span>
  );
}

export function LogoMark() {
  return (
    <div
      className="site-logo group flex min-w-0 items-center gap-2.5 text-white sm:gap-3.5"
      aria-label="Threes."
    >
      <svg
        className="site-logo-mark h-7 w-auto shrink-0 overflow-visible text-white/90 transition-colors duration-300 group-hover:text-white sm:h-9 lg:h-10"
        viewBox="45 15 150 150"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="5" strokeLinejoin="round">
          <polygon points="120,20 155,40 120,60 85,40" />
          <polygon points="85,40 120,60 120,100 85,80" />
          <polygon points="155,40 120,60 120,100 155,80" />
          <polygon points="85,80 120,100 85,120 50,100" />
          <polygon points="50,100 85,120 85,160 50,140" />
          <polygon points="120,100 85,120 85,160 120,140" />
          <polygon points="155,80 190,100 155,120 120,100" />
          <polygon points="120,100 155,120 155,160 120,140" />
          <polygon points="190,100 155,120 155,160 190,140" />
        </g>
      </svg>
      <BrandName className="site-logo-word font-roobert text-base font-semibold leading-none text-white sm:text-xl lg:text-[1.35rem]" />
    </div>
  );
}
