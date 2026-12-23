import { Info } from 'lucide-react'

/**
 * Every environmental figure in Aqua-Compute is a simulated estimate, not a
 * real measurement. This badge is the single shared way that gets communicated
 * so the labeling stays consistent across the calculator, receipts, twin, and
 * every dashboard added in later phases.
 */
export default function EstimateBadge({ label = 'Estimated' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-xs text-amber-400">
      <Info size={12} />
      {label}
    </span>
  )
}
