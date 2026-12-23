import { useEffect, useState } from 'react'

interface ProgressBarProps {
  percent: number
  colorClassName?: string
  trackClassName?: string
  height?: number
}

export default function ProgressBar({
  percent,
  colorClassName = 'bg-gradient-to-r from-aqua-600 to-aqua-400',
  trackClassName = 'bg-white/10',
  height = 8,
}: ProgressBarProps) {
  const [animated, setAnimated] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setAnimated(Math.max(0, Math.min(100, percent))), 60)
    return () => clearTimeout(t)
  }, [percent])

  return (
    <div className={`w-full rounded-full overflow-hidden ${trackClassName}`} style={{ height }}>
      <div
        className={`h-full rounded-full transition-[width] duration-[1100ms] ease-out ${colorClassName}`}
        style={{ width: `${animated}%` }}
      />
    </div>
  )
}
