interface SliderProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  onChange: (value: number) => void
  valueLabel?: string
}

export default function Slider({ label, value, min, max, step = 1, onChange, valueLabel }: SliderProps) {
  const percent = ((value - min) / (max - min)) * 100

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm text-abyss-100/70">{label}</label>
        <span className="text-sm font-medium text-aqua-400">{valueLabel ?? value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer accent-aqua-500"
        style={{
          background: `linear-gradient(to right, #22D3EE ${percent}%, rgba(255,255,255,0.1) ${percent}%)`,
        }}
      />
    </div>
  )
}
