import { useEffect, useState } from 'react'

interface GaugeProps {
  percent: number
  label: string
  valueLabel: string
  size?: number
  colorClassName?: string
}

/**
 * A circular progress gauge. `percent` drives the filled arc (0-100);
 * `valueLabel` is the text shown in the center, which can differ from the
 * percent (e.g. "82" for an Aqua Score out of 100, or "High" for impact).
 */
export default function Gauge({
  percent,
  label,
  valueLabel,
  size = 128,
  colorClassName = 'stroke-aqua-500',
}: GaugeProps) {
  const [animated, setAnimated] = useState(0)
  const stroke = 10
  const radius = size / 2 - stroke
  const circumference = 2 * Math.PI * radius

  useEffect(() => {
    const t = setTimeout(() => setAnimated(Math.max(0, Math.min(100, percent))), 60)
    return () => clearTimeout(t)
  }, [percent])

  const offset = circumference - (animated / 100) * circumference

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke} className="stroke-white/10" fill="none" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            className={`${colorClassName} transition-[stroke-dashoffset] duration-[1200ms] ease-out`}
            style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-display text-xl font-semibold">{valueLabel}</span>
        </div>
      </div>
      <span className="text-xs text-abyss-100/60 text-center">{label}</span>
    </div>
  )
}
