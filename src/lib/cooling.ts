export interface CoolingMethod {
  id: string
  name: string
  description: string
  /** 0-100, higher = more water used */
  waterImpact: number
  /** 0-100, higher = more energy used */
  energyImpact: number
  /** 0-100, higher = more effective at removing heat */
  coolingEfficiency: number
}

export const COOLING_METHODS: CoolingMethod[] = [
  {
    id: 'air',
    name: 'Air cooling',
    description: 'Fans and heat sinks move heat into ambient air. Simple, but limited at high densities.',
    waterImpact: 15,
    energyImpact: 70,
    coolingEfficiency: 45,
  },
  {
    id: 'water',
    name: 'Water cooling',
    description: 'Chilled water loops and evaporative cooling towers remove heat efficiently, at the cost of water use.',
    waterImpact: 85,
    energyImpact: 50,
    coolingEfficiency: 75,
  },
  {
    id: 'direct-to-chip',
    name: 'Direct-to-chip / liquid',
    description: 'Coolant is routed directly to the hottest components, cutting both water and energy needs.',
    waterImpact: 35,
    energyImpact: 30,
    coolingEfficiency: 90,
  },
  {
    id: 'closed-loop',
    name: 'Closed-loop cooling',
    description: 'Coolant is continuously recirculated with minimal evaporative loss — the lowest water footprint.',
    waterImpact: 18,
    energyImpact: 38,
    coolingEfficiency: 84,
  },
]
