import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

export default function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar onMenuClick={() => setMenuOpen(!menuOpen)} />
      <div className="md:flex">
        <Sidebar open={menuOpen} closeMenu={() => setMenuOpen(false)} />
        <main className="min-w-0 flex-1 p-5 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
