import { MapPin } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'

export default function TaskCard({ title, location, status, date }) {
  const statusClass = status === 'Resolved'
    ? 'bg-green-100 text-green-700'
    : status === 'In Progress'
      ? 'bg-blue-100 text-blue-700'
      : 'bg-amber-100 text-amber-700'

  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-3">
          <CardTitle className="text-base">{title}</CardTitle>
          <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-medium ${statusClass}`}>{status}</span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
          <span className="flex items-center gap-1"><MapPin size={15} />{location}</span>
          <span>{date}</span>
        </div>
      </CardContent>
    </Card>
  )
}
