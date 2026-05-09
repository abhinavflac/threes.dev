import { WorkVisualScrollMotion } from "../../../components/animation/WorkVisualScrollMotion";

export function ProjectArchitectureVisual() {
  return (
    <WorkVisualScrollMotion className="architecture-motion-visual relative h-[280px] w-full overflow-hidden border border-white/10 bg-[#070707]">
      <div className="absolute inset-0 section-grid border-0 opacity-45" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 720 280" aria-hidden="true">
        <defs>
          <linearGradient id="architectureActiveFlow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#76DEC8" stopOpacity="0.18" />
            <stop offset="45%" stopColor="#A7EADC" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#9B5CFF" stopOpacity="0.62" />
          </linearGradient>
          <filter id="architecturePulseGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          className="architecture-flow-path"
          d="M60 140 H180 C230 140 230 72 280 72 H438 C488 72 488 140 540 140 H660"
          fill="none"
          stroke="url(#architectureActiveFlow)"
          strokeWidth="2"
        />
        <path
          className="architecture-dashed-path"
          d="M60 140 H180 C230 140 230 214 280 214 H438 C488 214 488 140 540 140 H660"
          fill="none"
          stroke="rgba(255,255,255,0.24)"
          strokeDasharray="7 9"
        />
        <circle
          className="architecture-flow-dot-primary"
          cx="60"
          cy="140"
          r="4"
          fill="#A7EADC"
          filter="url(#architecturePulseGlow)"
        />
        <circle
          className="architecture-flow-dot-secondary"
          cx="60"
          cy="140"
          r="3"
          fill="#9B5CFF"
          opacity="0.88"
          filter="url(#architecturePulseGlow)"
        />
        {[80, 260, 460, 640].map((x, index) => (
          <g key={x} className="architecture-node" style={{ animationDelay: `${index * 420}ms` }}>
            <rect
              x={x - 48}
              y={index % 2 ? 176 : 102}
              width="96"
              height="58"
              fill="#090909"
              stroke="rgba(255,255,255,0.18)"
            />
            <rect
              className="architecture-node-bar"
              x={x - 30}
              y={(index % 2 ? 176 : 102) + 18}
              width={36 + index * 8}
              height="5"
              fill={index === 3 ? "#A7EADC" : "#76DEC8"}
            />
            <rect
              x={x - 30}
              y={(index % 2 ? 176 : 102) + 34}
              width={54 - index * 4}
              height="5"
              fill="rgba(255,255,255,0.55)"
            />
          </g>
        ))}
      </svg>
    </WorkVisualScrollMotion>
  );
}

export function ProjectPipelineVisual() {
  const events = Array.from({ length: 18 }, (_, index) => ({
    x: 36 + (index % 3) * 34,
    y: 42 + Math.floor(index / 3) * 44,
    delay: `${index * 0.13}s`
  }));

  const warehouseRows = Array.from({ length: 5 }, (_, index) => ({
    y: 126 + index * 24,
    width: 112 - index * 9
  }));

  const bars = [46, 92, 64, 122, 78, 108];

  return (
    <WorkVisualScrollMotion className="data-plane-visual relative aspect-[16/9] w-full overflow-hidden border border-white/10 bg-[#060606]">
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 724 407" aria-hidden="true">
        <defs>
          <linearGradient id="dataPlaneStream" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#76DEC8" />
            <stop offset="50%" stopColor="#A7EADC" />
            <stop offset="100%" stopColor="#AFCDF6" />
          </linearGradient>
          <filter id="dataPlaneGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect x="1" y="1" width="722" height="405" fill="none" stroke="rgba(255,255,255,0.1)" />

        <g transform="translate(18 44)">
          {[
            "M118 143 C160 143 164 120 204 120",
            "M118 196 C160 196 164 174 204 174",
            "M364 120 C384 120 384 186 402 186",
            "M564 186 C580 186 580 184 590 184"
          ].map((path, index) => (
            <path
              key={path}
              className="data-plane-link"
              style={{ animationDelay: `${index * 0.3}s` }}
              d={path}
              fill="none"
              stroke={index === 3 ? "rgba(175,205,246,0.72)" : "rgba(167,234,220,0.58)"}
              strokeWidth="2"
              strokeDasharray="8 10"
              filter="url(#dataPlaneGlow)"
            />
          ))}

          <g className="data-event-cluster">
            <text x="44" y="28" fill="rgba(255,255,255,0.42)" fontSize="11">
              EVENT STREAM
            </text>
            {events.map((event, index) => (
              <rect
                key={index}
                className="data-event-dot"
                style={{ animationDelay: event.delay }}
                x={event.x}
                y={event.y}
                width="13"
                height="13"
                fill={index % 4 === 0 ? "#A7EADC" : "rgba(255,255,255,0.22)"}
              />
            ))}
          </g>

          <g className="data-transform-lanes">
            <text x="222" y="76" fill="rgba(255,255,255,0.42)" fontSize="11">
              TRANSFORM
            </text>
            {[0, 1, 2].map((lane) => (
              <g key={lane}>
                <rect
                  x="204"
                  y={105 + lane * 54}
                  width="160"
                  height="30"
                  fill="rgba(255,255,255,0.035)"
                  stroke="rgba(255,255,255,0.12)"
                />
                <rect
                  className="data-transform-fill"
                  style={{ animationDelay: `${lane * 0.45}s` }}
                  x="214"
                  y={115 + lane * 54}
                  width="92"
                  height="10"
                  fill="url(#dataPlaneStream)"
                />
              </g>
            ))}
          </g>

          <g className="data-warehouse">
            <text x="424" y="94" fill="rgba(255,255,255,0.42)" fontSize="11">
              WAREHOUSE
            </text>
            <rect
              x="402"
              y="112"
              width="162"
              height="148"
              fill="#090909"
              stroke="rgba(255,255,255,0.16)"
            />
            {warehouseRows.map((row, index) => (
              <rect
                key={row.y}
                className="data-table-row"
                style={{ animationDelay: `${index * 0.22}s` }}
                x="426"
                y={row.y}
                width={row.width}
                height="8"
                fill={index === 0 ? "#A7EADC" : "rgba(255,255,255,0.48)"}
              />
            ))}
          </g>

          <g className="data-dashboard">
            <text x="606" y="96" fill="rgba(255,255,255,0.42)" fontSize="11">
              LIVE BI
            </text>
            <rect
              x="590"
              y="112"
              width="96"
              height="148"
              fill="rgba(255,255,255,0.035)"
              stroke="rgba(255,255,255,0.16)"
            />
            {bars.map((height, index) => (
              <rect
                key={index}
                className="data-dashboard-bar"
                style={{ animationDelay: `${index * 0.18}s` }}
                x={604 + index * 12}
                y={238 - height}
                width="7"
                height={height}
                fill={index % 2 ? "#AFCDF6" : "#76DEC8"}
              />
            ))}
          </g>
        </g>
      </svg>
    </WorkVisualScrollMotion>
  );
}
