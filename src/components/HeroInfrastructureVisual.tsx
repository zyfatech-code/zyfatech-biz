import React, { useEffect, useState } from 'react';

export function HeroInfrastructureVisual() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [enableInteractive, setEnableInteractive] = useState(false);

  useEffect(() => {
    const checkCapability = () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktop = window.innerWidth >= 1024;
      setEnableInteractive(!reduced && isDesktop);
    };
    checkCapability();
    window.addEventListener('resize', checkCapability);
    return () => window.removeEventListener('resize', checkCapability);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!enableInteractive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setParallax({ x: relX * 14, y: relY * 10 });
  };

  const handleMouseLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const layerStyle = (depth: number): React.CSSProperties =>
    enableInteractive
      ? {
          transform: `translate3d(${parallax.x * depth}px, ${parallax.y * depth}px, 0)`,
          transition: 'transform 280ms cubic-bezier(0.16, 1, 0.3, 1)',
        }
      : {};

  return (
    <div
      className="relative w-full max-w-[640px] mx-auto select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Ilustrasi arsitektur ekosistem infrastruktur IT digital"
      role="img"
    >
      {/* Multi-layered Ambient Optical Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full blur-3xl opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 58% 48% at 52% 48%, rgba(0, 191, 166, 0.38), rgba(0, 107, 98, 0.14) 48%, rgba(7, 21, 33, 0) 74%)',
        }}
      />

      <svg
        viewBox="0 0 680 560"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 w-full h-auto"
      >
        <defs>
          <linearGradient id="zdnPlatTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#122840" />
            <stop offset="55%" stopColor="#0C1D31" />
            <stop offset="100%" stopColor="#081523" />
          </linearGradient>
          <linearGradient id="zdnPlatL" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E233A" />
            <stop offset="100%" stopColor="#06101B" />
          </linearGradient>
          <linearGradient id="zdnPlatR" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#091A2B" />
            <stop offset="100%" stopColor="#040C14" />
          </linearGradient>
          <linearGradient id="zdnEdgeGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#008F83" stopOpacity="0.15" />
            <stop offset="45%" stopColor="#5EEAD4" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#00BFA6" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="zdnRackTop" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#23456B" />
            <stop offset="100%" stopColor="#11253B" />
          </linearGradient>
          <linearGradient id="zdnRackFace" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#152E4A" />
            <stop offset="100%" stopColor="#0A192A" />
          </linearGradient>
          <linearGradient id="zdnRackSide" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0D2035" />
            <stop offset="100%" stopColor="#06121F" />
          </linearGradient>
          <linearGradient id="zdnCloudFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1A4260" />
            <stop offset="100%" stopColor="#0C2236" />
          </linearGradient>
          <linearGradient id="zdnShieldFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5EEAD4" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#00BFA6" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="zdnGlassScreen" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0F2A43" />
            <stop offset="100%" stopColor="#081726" />
          </linearGradient>
          <linearGradient id="zdnToscaRim" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5EEAD4" />
            <stop offset="100%" stopColor="#008F83" />
          </linearGradient>
          <linearGradient id="zdnBeam" x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#00BFA6" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0" />
          </linearGradient>
          <filter id="zdnGlow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Ground Ambient Shadow */}
        <ellipse cx="340" cy="462" rx="250" ry="68" fill="#030A11" opacity="0.82" />

        {/* Secondary Base Shadow Platform (Subtle Architectural Plinth) */}
        <g style={layerStyle(0.18)}>
          <polygon
            points="340,210 604,342 340,474 76,342"
            fill="none"
            stroke="#00BFA6"
            strokeOpacity="0.14"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          {/* Corner Anchor Nodes on Outer Perimeter */}
          <circle cx="340" cy="210" r="2.5" fill="#5EEAD4" opacity="0.55" />
          <circle cx="604" cy="342" r="2.5" fill="#00BFA6" opacity="0.45" />
          <circle cx="340" cy="474" r="2.5" fill="#00BFA6" opacity="0.45" />
          <circle cx="76" cy="342" r="2.5" fill="#5EEAD4" opacity="0.55" />
        </g>

        {/* Main Isometric Platform */}
        <g style={layerStyle(0.3)}>
          <polygon
            points="340,228 574,345 340,462 106,345"
            fill="url(#zdnPlatTop)"
            stroke="url(#zdnEdgeGlow)"
            strokeWidth="1.25"
          />
          {/* Platform Chamfered Side Faces */}
          <polygon
            points="106,345 340,462 340,484 106,367"
            fill="url(#zdnPlatL)"
            stroke="#1B3654"
            strokeWidth="0.7"
          />
          <polygon
            points="340,462 574,345 574,367 340,484"
            fill="url(#zdnPlatR)"
            stroke="#132940"
            strokeWidth="0.7"
          />
          {/* Precision Accent Line Along Front Chamfer */}
          <line x1="106" y1="354" x2="340" y2="471" stroke="#00BFA6" strokeOpacity="0.28" strokeWidth="1" />
          <line x1="340" y1="471" x2="574" y2="354" stroke="#5EEAD4" strokeOpacity="0.16" strokeWidth="1" />

          {/* Architectural Isometric Grid */}
          <g stroke="#5EEAD4" strokeOpacity="0.085" strokeWidth="0.8">
            <line x1="152" y1="322" x2="386" y2="439" />
            <line x1="199" y1="299" x2="433" y2="416" />
            <line x1="246" y1="275" x2="480" y2="392" />
            <line x1="293" y1="252" x2="527" y2="369" />
            <line x1="152" y1="368" x2="386" y2="251" />
            <line x1="199" y1="392" x2="433" y2="275" />
            <line x1="246" y1="415" x2="480" y2="298" />
            <line x1="293" y1="439" x2="527" y2="322" />
          </g>

          {/* Expanding Signal Ring Under Core Server */}
          <ellipse
            cx="326"
            cy="332"
            rx="56"
            ry="28"
            fill="none"
            stroke="#00BFA6"
            strokeWidth="1.2"
            className="animate-ring-expand"
          />

          {/* Orthogonal Fiber Optic Data Paths */}
          <g strokeWidth="1.8" strokeLinecap="round" fill="none">
            {/* Switch -> Main Rack */}
            <path d="M214 356 L264 381 L312 357" stroke="#00BFA6" strokeOpacity="0.28" />
            <path d="M214 356 L264 381 L312 357" stroke="#5EEAD4" className="animate-dash-flow" filter="url(#zdnGlow)" />

            {/* Left Rack -> Main Rack -> Database */}
            <path d="M242 296 L286 318 L348 287 L434 330" stroke="#00BFA6" strokeOpacity="0.28" />
            <path d="M242 296 L286 318 L348 287 L434 330" stroke="#5EEAD4" className="animate-dash-flow-slow" />

            {/* Main Rack -> Workstation */}
            <path d="M342 368 L398 396 L432 379" stroke="#00BFA6" strokeOpacity="0.28" />
            <path d="M342 368 L398 396 L432 379" stroke="#5EEAD4" className="animate-dash-flow-reverse" />

            {/* Database -> Security Perimeter */}
            <path d="M474 282 L512 263 L512 198" stroke="#00BFA6" strokeOpacity="0.25" />
            <path d="M474 282 L512 263 L512 198" stroke="#5EEAD4" className="animate-dash-flow" />

            {/* Left Node -> Cloud */}
            <path d="M126 226 L126 172 L242 114" stroke="#00BFA6" strokeOpacity="0.22" />
            <path d="M126 226 L126 172 L242 114" stroke="#5EEAD4" className="animate-dash-flow-slow" />
          </g>

          {/* Subtle Vertical Uplink Beam: Core Rack -> Cloud */}
          <path d="M312 178 L348 196 L348 118 L312 100 Z" fill="url(#zdnBeam)" opacity="0.5" />
          <line x1="330" y1="184" x2="330" y2="118" stroke="#5EEAD4" strokeOpacity="0.45" strokeWidth="1.4" strokeDasharray="5 7" className="animate-dash-flow" />
        </g>

        {/* Server Rack 01 (Secondary Left-Back) */}
        <g style={layerStyle(0.62)}>
          <polygon points="184,180 248,148 296,172 232,204" fill="url(#zdnRackTop)" stroke="#5EEAD4" strokeOpacity="0.4" strokeWidth="0.9" />
          <polygon points="184,180 232,204 232,334 184,310" fill="url(#zdnRackFace)" stroke="#1D3A5A" strokeWidth="0.8" />
          <polygon points="232,204 296,172 296,302 232,334" fill="url(#zdnRackSide)" stroke="#16304B" strokeWidth="0.8" />
          {[0, 1, 2, 3, 4, 5].map((slot) => {
            const y = 212 + slot * 19;
            return (
              <g key={slot}>
                <polygon
                  points={`190,${y - 22} 226,${y - 4} 226,${y + 7} 190,${y - 11}`}
                  fill="#081523"
                  stroke="#00BFA6"
                  strokeOpacity={slot === 0 || slot === 3 ? 0.5 : 0.2}
                  strokeWidth="0.7"
                />
                <circle
                  cx="196"
                  cy={y - 14}
                  r="1.7"
                  fill={slot === 0 || slot === 3 ? '#5EEAD4' : '#00BFA6'}
                  className={slot === 3 ? 'animate-pulse-soft' : ''}
                />
                <line
                  x1="204"
                  y1={y - 10}
                  x2="220"
                  y2={y - 2}
                  stroke="#365778"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
        </g>

        {/* Server Rack 02 (Primary Center Core) */}
        <g style={layerStyle(0.88)}>
          {/* Top Rim Specular Highlight */}
          <polygon points="266,188 336,153 388,179 318,214" fill="url(#zdnRackTop)" stroke="url(#zdnToscaRim)" strokeWidth="1.2" />
          <polygon points="266,188 318,214 318,368 266,342" fill="url(#zdnRackFace)" stroke="#00BFA6" strokeOpacity="0.45" strokeWidth="0.9" />
          <polygon points="318,214 388,179 388,333 318,368" fill="url(#zdnRackSide)" stroke="#1E3B5A" strokeWidth="0.85" />
          {/* Rack Ventilation Texture on Side */}
          {[0, 1, 2, 3, 4].map((v) => (
            <line
              key={v}
              x1="330"
              y1={238 + v * 20}
              x2="376"
              y2={215 + v * 20}
              stroke="#1E3A58"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          ))}
          {/* 7 Precision Blade Bays */}
          {[0, 1, 2, 3, 4, 5, 6].map((slot) => {
            const y = 222 + slot * 19;
            return (
              <g key={slot}>
                <polygon
                  points={`272,${y - 22} 312,${y - 2} 312,${y + 9} 272,${y - 11}`}
                  fill="#071421"
                  stroke="#00BFA6"
                  strokeOpacity={slot === 0 || slot === 2 || slot === 4 ? 0.65 : 0.25}
                  strokeWidth="0.75"
                />
                <circle
                  cx="279"
                  cy={y - 13}
                  r="1.9"
                  fill={slot === 0 || slot === 2 ? '#5EEAD4' : '#00BFA6'}
                  className={slot === 2 ? 'animate-pulse-soft' : ''}
                />
                <line
                  x1="287"
                  y1={y - 9}
                  x2="305"
                  y2={y}
                  stroke={slot === 0 ? '#5EEAD4' : '#355678'}
                  strokeOpacity={slot === 0 ? 0.72 : 0.9}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>
            );
          })}
          {/* Top Subtle Logo Mark on Core Rack */}
          <path d="M312 184 H338 L322 194 H348" stroke="#5EEAD4" strokeWidth="1.5" strokeOpacity="0.65" fill="none" />
        </g>

        {/* Storage Array / Database Cluster (Right) */}
        <g style={layerStyle(0.95)}>
          <g transform="translate(426, 250)">
            {[42, 21, 0].map((offsetY, idx) => (
              <g key={idx} transform={`translate(0, ${offsetY})`}>
                <path
                  d="M0 14 L0 31 C0 39 20 46 44 46 C68 46 88 39 88 31 L88 14 Z"
                  fill="#0C2137"
                  stroke="#00BFA6"
                  strokeOpacity={idx === 2 ? 0.72 : 0.35}
                  strokeWidth="1"
                />
                <ellipse
                  cx="44"
                  cy="14"
                  rx="44"
                  ry="14"
                  fill="#163554"
                  stroke="#5EEAD4"
                  strokeOpacity={idx === 2 ? 0.8 : 0.38}
                  strokeWidth="1"
                />
                <ellipse
                  cx="44"
                  cy="14"
                  rx="24"
                  ry="7.2"
                  fill="none"
                  stroke="#00BFA6"
                  strokeOpacity="0.45"
                  strokeWidth="0.9"
                />
                {/* Status Indicator on Cylinder Rim */}
                <circle
                  cx="16"
                  cy="31"
                  r="1.8"
                  fill={idx === 2 ? '#5EEAD4' : '#00BFA6'}
                  className={idx === 2 ? 'animate-pulse-soft' : ''}
                />
              </g>
            ))}
          </g>
        </g>

        {/* Managed Network Switch (Front-Left) */}
        <g style={layerStyle(0.82)}>
          <polygon points="124,332 200,294 260,324 184,362" fill="#193A5C" stroke="#5EEAD4" strokeOpacity="0.48" strokeWidth="1" />
          <polygon points="124,332 184,362 184,380 124,350" fill="#0E253D" stroke="#00BFA6" strokeOpacity="0.35" strokeWidth="0.85" />
          <polygon points="184,362 260,324 260,342 184,380" fill="#081625" stroke="#1E3B5A" strokeWidth="0.85" />
          {/* Ethernet Ports */}
          {[0, 1, 2, 3, 4, 5].map((p) => (
            <rect
              key={p}
              x={133 + p * 8.2}
              y={344 + p * 4.1}
              width="4.8"
              height="4.6"
              rx="0.8"
              fill={p % 2 === 0 ? '#5EEAD4' : '#008F83'}
              transform="skewY(26)"
            />
          ))}
        </g>

        {/* Connected Enterprise Endpoint (Front-Right) */}
        <g style={layerStyle(1.02)}>
          <g transform="translate(384, 366)">
            <polygon points="0,34 64,2 118,29 54,61" fill="#142C47" stroke="#5EEAD4" strokeOpacity="0.42" strokeWidth="0.95" />
            <polygon points="0,34 54,61 54,67 0,40" fill="#0A1A2C" />
            <polygon points="54,61 118,29 118,35 54,67" fill="#07121F" />
            {/* Vertical Glass Display */}
            <polygon points="64,2 64,-48 118,-21 118,29" fill="url(#zdnGlassScreen)" stroke="#5EEAD4" strokeOpacity="0.62" strokeWidth="1.2" />
            {/* Minimal Abstract Interface Lines */}
            <line x1="74" y1="-26" x2="100" y2="-13" stroke="#5EEAD4" strokeWidth="2.1" strokeLinecap="round" opacity="0.9" />
            <line x1="74" y1="-13" x2="106" y2="3" stroke="#00BFA6" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
            <line x1="74" y1="-3" x2="94" y2="7" stroke="#365778" strokeWidth="1.6" strokeLinecap="round" />
            <line x1="74" y1="6" x2="102" y2="20" stroke="#284360" strokeWidth="1.4" strokeLinecap="round" />
          </g>
        </g>

        {/* Floating Cloud Infrastructure Node (Top-Center) */}
        <g className="animate-float-slow">
          <g style={layerStyle(1.25)}>
            <g transform="translate(238, 42)">
              <path
                d="M44 74 H136 C155 74 170 60 170 42 C170 26 158 13 142 11 C134 -6 113 -16 92 -12 C75 -9 61 3 56 19 C35 20 18 35 18 53 C18 65 30 74 44 74 Z"
                fill="url(#zdnCloudFill)"
                stroke="url(#zdnToscaRim)"
                strokeWidth="1.5"
                transform="translate(0, 18)"
              />
              {/* Clean Cloud Blade Graphic */}
              <g transform="translate(68, 42)">
                <rect x="0" y="0" width="48" height="11" rx="2.5" fill="#091827" stroke="#00BFA6" strokeOpacity="0.4" strokeWidth="0.9" />
                <circle cx="8" cy="5.5" r="2" fill="#5EEAD4" />
                <line x1="16" y1="5.5" x2="39" y2="5.5" stroke="#00BFA6" strokeWidth="1.5" strokeLinecap="round" />
                <rect x="0" y="16" width="48" height="11" rx="2.5" fill="#091827" stroke="#00BFA6" strokeOpacity="0.3" strokeWidth="0.9" />
                <circle cx="8" cy="21.5" r="2" fill="#00BFA6" />
                <line x1="16" y1="21.5" x2="34" y2="21.5" stroke="#365778" strokeWidth="1.5" strokeLinecap="round" />
              </g>
            </g>
          </g>
        </g>

        {/* Floating Cybersecurity Shield (Top-Right) */}
        <g className="animate-float-delayed">
          <g style={layerStyle(1.38)}>
            <g transform="translate(476, 120)">
              <path
                d="M36 0 L68 14 V42 C68 62 54 78 36 86 C18 78 4 62 4 42 V14 L36 0 Z"
                fill="url(#zdnShieldFill)"
                stroke="#5EEAD4"
                strokeWidth="1.4"
              />
              <path
                d="M36 12 L58 21 V41 C58 55 48 67 36 73 C24 67 14 55 14 41 V21 L36 12 Z"
                fill="none"
                stroke="#00BFA6"
                strokeOpacity="0.32"
                strokeWidth="0.9"
              />
              <path
                d="M25 42 L33 50 L48 34"
                stroke="#5EEAD4"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </g>
        </g>

        {/* Floating Abstract Topology Glass Tile (Left) */}
        <g className="animate-float-delayed">
          <g style={layerStyle(1.2)}>
            <g transform="translate(64, 178)">
              <rect
                x="0"
                y="0"
                width="108"
                height="68"
                rx="10"
                fill="#0D2239"
                fillOpacity="0.88"
                stroke="#00BFA6"
                strokeOpacity="0.48"
                strokeWidth="1.1"
              />
              <line x1="15" y1="18" x2="56" y2="18" stroke="#5EEAD4" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="15" y1="30" x2="88" y2="30" stroke="#2D4D6E" strokeWidth="1.8" strokeLinecap="round" />
              <polyline
                points="15,52 33,42 50,47 70,35 92,40"
                stroke="#00BFA6"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
              <circle cx="70" cy="35" r="2.6" fill="#5EEAD4" filter="url(#zdnGlow)" />
            </g>
          </g>
        </g>

        {/* Subtle Glowing Data Nodes */}
        <g fill="#5EEAD4" filter="url(#zdnGlow)">
          <circle cx="242" cy="114" r="2.5" className="animate-pulse-soft" />
          <circle cx="434" cy="330" r="2.2" className="animate-pulse-soft" />
          <circle cx="512" cy="263" r="2.2" />
          <circle cx="264" cy="381" r="2.2" />
          <circle cx="348" cy="287" r="2.4" className="animate-pulse-soft" />
          <circle cx="126" cy="226" r="2" opacity="0.7" />
        </g>
      </svg>
    </div>
  );
}
