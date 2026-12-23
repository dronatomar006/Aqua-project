import { NavLink } from 'react-router-dom'
import { Settings, Waves } from 'lucide-react'
import { navItems } from '../../lib/navigation'

export default function Sidebar() {
  return (
    <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 border-r border-white/5 bg-abyss-900/80 backdrop-blur-xl z-40">
      <div className="flex items-center gap-2.5 px-6 h-20 border-b border-white/5">
        <div className="grid place-items-center w-9 h-9 rounded-lg bg-gradient-to-br from-aqua-500 to-aqua-700">
          <Waves size={18} className="text-abyss-950" />
        </div>
        <span className="font-display text-lg font-semibold tracking-tight">Aqua-Compute</span>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-6 space-y-1">
        {navItems.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm transition-colors ${
                isActive
                  ? 'bg-aqua-500/10 text-aqua-400 border border-aqua-500/20'
                  : 'text-abyss-100/70 border border-transparent hover:bg-white/5 hover:text-white'
              }`
            }
          >
            <Icon size={18} strokeWidth={1.8} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-3 py-4 border-t border-white/5">
        <button className="flex items-center gap-3 w-full rounded-xl px-3.5 py-2.5 text-sm text-abyss-100/70 hover:bg-white/5 hover:text-white transition-colors">
          <Settings size={18} strokeWidth={1.8} />
          Profile & settings
        </button>
      </div>
    </aside>
  )
}
