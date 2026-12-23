import type { ReactNode } from 'react'
import Sidebar from './Sidebar'
import MobileNav from './MobileNav'
import DemoModeToggle from './DemoModeToggle'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-depth-gradient text-white">
      <Sidebar />
      <MobileNav />

      <div className="lg:pl-64">
        <div className="hidden lg:flex items-center justify-end h-20 px-8 border-b border-white/5">
          <DemoModeToggle />
        </div>

        <main className="pt-16 lg:pt-0">{children}</main>
      </div>
    </div>
  )
}
