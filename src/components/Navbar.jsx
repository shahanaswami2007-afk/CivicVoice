import { Bell, Search } from 'lucide-react'
import { Button } from './ui/button'

export default function Navbar() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-5 sm:px-8">
      <div>
        <p className="text-lg font-semibold text-slate-900">CivicVoice</p>
        <p className="hidden text-xs text-muted-foreground sm:block">Public infrastructure monitoring</p>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" aria-label="Search"><Search size={18} /></Button>
        <Button variant="ghost" size="sm" aria-label="Notifications"><Bell size={18} /></Button>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white">SS</div>
      </div>
    </header>
  )
}
