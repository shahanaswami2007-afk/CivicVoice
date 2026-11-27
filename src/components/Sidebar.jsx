import { NavLink } from 'react-router-dom'
import { LayoutDashboard, MessageSquare, PlusCircle, Map, Settings } from 'lucide-react'

const items = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard },
  { label: 'Report an Issue', path: '/report', icon: PlusCircle },
  { label: 'Complaints', path: '/complaints', icon: MessageSquare },
  { label: 'Map View', path: '/map', icon: Map },
  { label: 'Settings', path: '/settings', icon: Settings },
]

export default function Sidebar({ open, closeMenu }) {
  return (
    <aside className={`${open ? 'block' : 'hidden'} w-full border-b bg-white p-3 md:block md:min-h-[calc(100vh-4rem)] md:w-56 md:border-b-0 md:border-r md:p-5`}>
      <p className="mb-3 hidden px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground md:block">Menu</p>
      <nav className="flex flex-col gap-2">
        {items.map(({ label, path, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            onClick={closeMenu}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                isActive ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'
              }`
            }
          >
            <Icon size={17} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
