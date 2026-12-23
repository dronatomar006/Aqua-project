const droplets = [
  { left: '18%', delay: '0s', size: 10 },
  { left: '32%', delay: '1.1s', size: 7 },
  { left: '52%', delay: '0.5s', size: 9 },
  { left: '68%', delay: '1.7s', size: 6 },
  { left: '80%', delay: '0.9s', size: 8 },
]

export default function HeroVisual() {
  return (
    <div className="relative aspect-square w-full max-w-md mx-auto select-none" aria-hidden="true">
      {/* Ripples emanating from the chip, standing in for cooling/water waves */}
      <div className="absolute inset-0 grid place-items-center">
        <span className="absolute w-40 h-40 rounded-full border border-aqua-500/30 animate-ripple" />
        <span className="absolute w-40 h-40 rounded-full border border-aqua-500/30 animate-ripple [animation-delay:0.8s]" />
        <span className="absolute w-40 h-40 rounded-full border border-aqua-500/30 animate-ripple [animation-delay:1.6s]" />
      </div>

      {/* Falling droplets */}
      <div className="absolute inset-0 overflow-hidden rounded-3xl">
        {droplets.map((d, i) => (
          <span
            key={i}
            className="absolute top-[-10%] rounded-full bg-aqua-400/70 blur-[0.5px]"
            style={{
              left: d.left,
              width: d.size,
              height: d.size * 1.4,
              animation: `drop 3.2s ${d.delay} linear infinite`,
            }}
          />
        ))}
      </div>

      {/* GPU / compute core */}
      <div className="absolute inset-0 grid place-items-center">
        <div className="relative w-40 h-40 rounded-2xl glass-strong grid place-items-center shadow-[0_0_60px_-10px_rgba(34,211,238,0.5)]">
          <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
            <rect x="16" y="16" width="32" height="32" rx="4" stroke="#5EEAD4" strokeWidth="2" />
            <rect x="24" y="24" width="16" height="16" rx="2" fill="#22D3EE" fillOpacity="0.25" stroke="#22D3EE" strokeWidth="1.5" />
            {[10, 22, 34, 46].map((y) => (
              <g key={y}>
                <line x1="4" y1={y} x2="16" y2={y} stroke="#5EEAD4" strokeWidth="1.5" />
                <line x1="48" y1={y} x2="60" y2={y} stroke="#5EEAD4" strokeWidth="1.5" />
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Orbiting server / cooling nodes */}
      <div className="absolute inset-0 animate-[spin_18s_linear_infinite]">
        {[0, 90, 180, 270].map((deg) => (
          <div
            key={deg}
            className="absolute top-1/2 left-1/2 w-9 h-9 -mt-4 -ml-4 rounded-lg glass grid place-items-center"
            style={{ transform: `rotate(${deg}deg) translate(150px) rotate(-${deg}deg)` }}
          >
            <div className="w-2 h-2 rounded-full bg-aqua-400 shadow-[0_0_10px_2px_rgba(94,234,212,0.8)]" />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes drop {
          0% { transform: translateY(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(340px); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
