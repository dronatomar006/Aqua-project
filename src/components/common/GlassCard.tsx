import type { HTMLAttributes, ReactNode } from 'react'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  strong?: boolean
  glow?: boolean
}

/**
 * The base surface used across Aqua-Compute for dashboard tiles, calculator
 * panels and receipts. Keep the glow prop for the one or two cards per view
 * that should draw the eye — not every card.
 */
export default function GlassCard({
  children,
  strong = false,
  glow = false,
  className = '',
  ...rest
}: GlassCardProps) {
  return (
    <div
      className={`rounded-2xl ${strong ? 'glass-strong' : 'glass'} ${
        glow ? 'shadow-[0_0_40px_-12px_rgba(34,211,238,0.35)]' : ''
      } ${className}`}
      {...rest}
    >
      {children}
    </div>
  )
}
