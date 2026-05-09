export function SystemArchitectureVisual() {
  return (
    <div className="relative overflow-hidden bg-transparent pb-4 md:min-h-[30rem] md:pb-0">
      <div className="relative z-20 px-5 pt-5 md:absolute md:left-6 md:top-6 md:px-0 md:pt-0">
        <p className="meta-label">System architecture</p>
        <h3 className="mt-3 max-w-[18rem] text-2xl font-normal leading-[1.02] md:text-3xl">
          Signals become decisions through clean interfaces.
        </h3>
      </div>
      <svg
        className="relative z-10 mt-2 h-[14rem] w-full md:absolute md:inset-0 md:mt-0 md:h-full"
        viewBox="0 0 900 520"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="systemRouteLine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#76DEC8" stopOpacity="0.18" />
            <stop offset="46%" stopColor="#A7EADC" stopOpacity="0.94" />
            <stop offset="76%" stopColor="#AFCDF6" stopOpacity="0.76" />
            <stop offset="100%" stopColor="#9B5CFF" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="systemMetricArea" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9B5CFF" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#9B5CFF" stopOpacity="0" />
          </linearGradient>
          <pattern id="systemGridPattern" width="72" height="48" patternUnits="userSpaceOnUse">
            <path
              d="M72 0 V48 M0 48 H72"
              fill="none"
              stroke="rgba(155,92,255,0.24)"
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="systemGridFadeGradient" cx="50%" cy="50%" r="72%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="54%" stopColor="white" stopOpacity="1" />
            <stop offset="82%" stopColor="white" stopOpacity="0.18" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="systemGridBlurGradient" cx="50%" cy="50%" r="72%">
            <stop offset="0%" stopColor="white" stopOpacity="0" />
            <stop offset="52%" stopColor="white" stopOpacity="0" />
            <stop offset="74%" stopColor="white" stopOpacity="0.36" />
            <stop offset="100%" stopColor="white" stopOpacity="0.72" />
          </radialGradient>
          <mask
            id="systemGridFadeMask"
            x="168"
            y="6"
            width="596"
            height="372"
            maskUnits="userSpaceOnUse"
            maskContentUnits="userSpaceOnUse"
          >
            <rect x="168" y="6" width="596" height="372" fill="url(#systemGridFadeGradient)" />
          </mask>
          <mask
            id="systemGridBlurMask"
            x="168"
            y="6"
            width="596"
            height="372"
            maskUnits="userSpaceOnUse"
            maskContentUnits="userSpaceOnUse"
          >
            <rect x="168" y="6" width="596" height="372" fill="url(#systemGridBlurGradient)" />
          </mask>
          <filter id="systemGridBlur" x="-10%" y="-10%" width="120%" height="120%">
            <feGaussianBlur stdDeviation="2.8" />
          </filter>
          <filter id="systemRouteGlow" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="2.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <g transform="translate(118 92)">
          <rect
            x="168"
            y="6"
            width="596"
            height="372"
            fill="url(#systemGridPattern)"
            filter="url(#systemGridBlur)"
            mask="url(#systemGridBlurMask)"
            opacity="0.32"
          />
          <rect
            x="168"
            y="6"
            width="596"
            height="372"
            fill="url(#systemGridPattern)"
            mask="url(#systemGridFadeMask)"
            opacity="0.24"
          />

          <path
            className="system-metric-area"
            d="M204 298 L244 252 L284 298 H342 L382 268 L410 292 L458 206 L492 250 H566 L606 158 L650 276 L694 206 L716 206 V332 H204 Z"
            fill="url(#systemMetricArea)"
          />
          <path
            className="system-metric-trace"
            d="M204 298 L244 252 L284 298 H342 L382 268 L410 292 L458 206 L492 250 H566 L606 158 L650 276 L694 206 L716 206"
            fill="none"
            stroke="#9B5CFF"
            strokeOpacity="0.72"
            strokeWidth="1.2"
          />

          <path
            className="system-route-primary"
            d="M34 170 H158 C204 170 204 100 252 100 H474 C512 100 512 170 552 170 H694"
            fill="none"
            stroke="url(#systemRouteLine)"
            strokeWidth="2"
            filter="url(#systemRouteGlow)"
          />
          <path
            className="system-route-secondary"
            d="M158 170 C198 196 198 238 238 238 H430 C488 238 496 196 552 170"
            fill="none"
            stroke="rgba(255,255,255,0.2)"
            strokeDasharray="8 10"
            strokeWidth="1.2"
          />

          <rect
            x="0"
            y="132"
            width="128"
            height="76"
            fill="#090909"
            stroke="rgba(255,255,255,0.15)"
          />
          <rect x="24" y="154" width="48" height="5" fill="#A7EADC" />
          <rect x="24" y="174" width="72" height="5" fill="rgba(255,255,255,0.45)" />

          <rect
            x="238"
            y="68"
            width="164"
            height="82"
            fill="#090909"
            stroke="rgba(255,255,255,0.15)"
          />
          <text x="262" y="96" fill="rgba(255,255,255,0.42)" fontSize="10">
            CONTROL PLANE
          </text>
          <rect x="262" y="116" width="64" height="5" fill="#A7EADC" />
          <rect x="262" y="132" width="102" height="5" fill="rgba(255,255,255,0.45)" />

          <rect
            x="210"
            y="214"
            width="132"
            height="76"
            fill="#090909"
            stroke="rgba(255,255,255,0.13)"
          />
          <rect x="236" y="238" width="62" height="5" fill="#A7EADC" />
          <rect x="236" y="256" width="82" height="5" fill="rgba(255,255,255,0.42)" />

          <rect
            x="514"
            y="132"
            width="128"
            height="76"
            fill="#090909"
            stroke="rgba(255,255,255,0.15)"
          />
          <rect x="540" y="154" width="70" height="5" fill="#A7EADC" />
          <rect x="540" y="174" width="64" height="5" fill="rgba(255,255,255,0.45)" />

          <rect
            x="616"
            y="234"
            width="126"
            height="76"
            fill="#090909"
            stroke="rgba(255,255,255,0.13)"
          />
          <rect x="642" y="258" width="66" height="5" fill="#A7EADC" />
          <rect x="642" y="276" width="54" height="5" fill="rgba(255,255,255,0.42)" />

          <circle className="system-route-dot" cx="694" cy="170" r="4" fill="#A7EADC" />
          <circle
            className="system-route-pulse"
            cx="694"
            cy="170"
            r="8"
            fill="none"
            stroke="#9B5CFF"
            strokeOpacity="0.72"
          />
        </g>
      </svg>
      <div className="capability-node-grid relative z-20 grid grid-cols-2 md:absolute md:bottom-0 md:left-0 md:right-0 md:grid-cols-4">
        {["ingest", "reason", "deploy", "observe"].map((item, index) => (
          <div
            key={item}
            className="capability-node flex min-h-[5.75rem] flex-col items-center justify-center bg-[#050505]/90 p-4 text-center md:min-h-[6.25rem] md:p-5"
          >
            <div className="text-[0.68rem] uppercase text-white/45">0{index + 1}</div>
            <div className="mt-3 text-xs font-semibold uppercase text-white/85">{item}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
