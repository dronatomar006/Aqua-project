import {
  LayoutDashboard,
  Droplets,
  Receipt,
  TrendingUp,
  Route,
  CalendarClock,
  Cpu,
  Snowflake,
  Map,
  FlaskConical,
  BarChart3,
} from 'lucide-react'
import type { NavItem } from '../types'

export const navItems: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'WaterWise AI', path: '/waterwise', icon: Droplets },
  { label: 'Water Receipt', path: '/receipt', icon: Receipt },
  { label: 'AI Trends', path: '/trends', icon: TrendingUp },
  { label: 'Smart Routing', path: '/routing', icon: Route },
  { label: 'Scheduling', path: '/scheduling', icon: CalendarClock },
  { label: 'Digital Twin', path: '/twin', icon: Cpu },
  { label: 'Cooling', path: '/cooling', icon: Snowflake },
  { label: 'Water Map', path: '/water-map', icon: Map },
  { label: 'What-If Simulator', path: '/what-if', icon: FlaskConical },
  { label: 'Analytics', path: '/analytics', icon: BarChart3 },
]
