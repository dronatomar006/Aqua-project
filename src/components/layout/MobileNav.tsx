import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Waves } from 'lucide-react'
import { navItems } from '../../lib/navigation'

export default function MobileNav() {
  const [open, setOpen] = useState(false)

  return (
    <div className="lg:hidden">
      <header className="fixed top-0 inset-x-0 z-40 flex items-center justify-between h-16 px-4 border-b border-white/5 bg-abyss-900/90 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <div className="grid place-items-center w-8 h-8 rounded-lg bg-gradient-to-br from-aqua-500 to-aqua-700">
            <Waves size={16} className="text-abyss-950" />
          </div>
          <span className="font-display text-base font-semibold">Aqua-Compute</span>
        </div>
        <button
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
          className="p-2 rounded-lg hover:bg-white/5"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 top-16 z-30 bg-abyss-900/98 backdrop-blur-xl overflow-y-auto">
          <nav className="px-4 py-6 space-y-1">
            {navItems.map(({ label, path, icon: Icon }) => (
              <NavLink
                key={path}
                to={path}
                end={path === '/'}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3.5 text-base transition-colors ${
                    isActive ? 'bg-aqua-500/10 text-aqua-400' : 'text-abyss-100/80 hover:bg-white/5'
                  }`
                }
              >
                <Icon size={20} strokeWidth={1.8} />
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </div>
  )
}
