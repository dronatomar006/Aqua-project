export interface WaterSource {
  id: string
  label: string
  percent: number
  color: string
}

export const WATER_SOURCES: WaterSource[] = [
  { id: 'freshwater', label: 'Freshwater', percent: 62, color: '#F0725E' },
  { id: 'reclaimed', label: 'Reclaimed water', percent: 28, color: '#22D3EE' },
  { id: 'rainwater', label: 'Rainwater', percent: 10, color: '#5EEAD4' },
]

export const FRESHWATER_RECOMMENDATIONS = [
  'Expand reclaimed-water capacity for cooling towers',
  'Add rainwater capture at data centers in wetter climates',
  'Shift toward closed-loop cooling to cut evaporative losses',
  'Set a freshwater-dependency target and track it over time',
]
