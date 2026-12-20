import styled, { keyframes } from 'styled-components'

const driftA = keyframes`
  0%, 100% { transform: translate3d(-2%, -1%, 0) scale(1); }
  50% { transform: translate3d(3%, 2%, 0) scale(1.035); }
`

const driftB = keyframes`
  0%, 100% { transform: translate3d(2%, 1%, 0) scale(1.02); }
  50% { transform: translate3d(-3%, -2%, 0) scale(1); }
`

const pulse = keyframes`
  0%, 100% { opacity: 0.22; }
  50% { opacity: 0.48; }
`

const Layer = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background:
    radial-gradient(circle at 82% 12%, rgba(46, 242, 200, 0.075), transparent 26%),
    radial-gradient(circle at 14% 82%, rgba(139, 124, 255, 0.07), transparent 22%),
    ${({ theme }) => theme.colors.bg.canvas};

  svg { width: 100%; height: 100%; }
  .wave-a { animation: ${driftA} 24s ease-in-out infinite; transform-origin: center; }
  .wave-b { animation: ${driftB} 30s ease-in-out infinite; transform-origin: center; }
  .signal { animation: ${pulse} 8s ease-in-out infinite; }

  @media (prefers-reduced-motion: reduce) {
    .wave-a, .wave-b, .signal { animation: none; }
  }
`

export function FluidBackground() {
  return (
    <Layer aria-hidden="true">
      <svg
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="cyan-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="violet-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g className="wave-a">
          <path
            d="M-120 710C170 520 390 820 650 650C880 500 1040 300 1720 470"
            stroke="#2EF2C8"
            strokeOpacity="0.28"
            strokeWidth="2.2"
            filter="url(#cyan-glow)"
          />
          <path
            d="M-100 746C190 556 410 856 670 686C900 536 1060 336 1740 506"
            stroke="#8CF8E3"
            strokeOpacity="0.14"
            strokeWidth="1.8"
          />
          <path
            d="M-80 672C210 482 430 782 690 612C920 462 1080 262 1760 432"
            stroke="#2EF2C8"
            strokeOpacity="0.12"
            strokeWidth="1.4"
          />
        </g>
        <g className="wave-b">
          <path
            d="M-140 290C180 430 380 130 700 290C980 430 1180 180 1740 330"
            stroke="#8B7CFF"
            strokeOpacity="0.24"
            strokeWidth="2.2"
            filter="url(#violet-glow)"
          />
          <path
            d="M-120 326C200 466 400 166 720 326C1000 466 1200 216 1760 366"
            stroke="#B9AFFF"
            strokeOpacity="0.14"
            strokeWidth="1.6"
          />
        </g>
        <g className="signal" stroke="#C9D6E6" strokeOpacity="0.12" strokeWidth="1">
          <circle cx="1240" cy="170" r="3" fill="#2EF2C8" fillOpacity="0.42" />
          <circle cx="1240" cy="170" r="24" strokeOpacity="0.08" />
          <circle cx="390" cy="720" r="2" fill="#8B7CFF" fillOpacity="0.38" />
          <circle cx="390" cy="720" r="18" strokeOpacity="0.06" />
        </g>
      </svg>
    </Layer>
  )
}
