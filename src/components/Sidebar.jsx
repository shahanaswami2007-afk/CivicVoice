import { LayoutDashboard, MessageSquare, Settings } from 'lucide-react'

const items = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Complaints', icon: MessageSquare },
  { label: 'Settings', icon: Settings },
]

export default function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="w-full border-b bg-white p-3 md:min-h-[calc(100vh-4rem)] md:w-56 md:border-b-0 md:border-r md:p-5">
      <p className="mb-3 hidden px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground md:block">Menu</p>
      <nav className="flex gap-2 md:flex-col">
        {items.map(({ label, icon: Icon }) => (
          <button
            key={label}
            onClick={() => setActivePage(label)}
            className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
              activePage === label ? 'bg-primary text-white' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Icon size={17} />
            {label}
          </button>
        ))}
      </nav>
    </aside>
  )
}
