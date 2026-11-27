import { useEffect } from 'react'
import TaskCard from '../components/TaskCard'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'

const reports = [
  { id: 1, title: 'Street light not working', location: 'Gandhipuram', status: 'In Progress', date: 'Today' },
  { id: 2, title: 'Road damage reported', location: 'Peelamedu', status: 'Pending', date: 'Yesterday' },
  { id: 3, title: 'Garbage collection issue', location: 'Saibaba Colony', status: 'Resolved', date: '22 Nov 2026' },
]

function SummaryCard({ label, value, note }) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold">{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
      </CardContent>
    </Card>
  )
}

export default function Dashboard() {
  useEffect(() => {
    document.title = 'CivicVoice | Dashboard'
  }, [])

  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">Overview of reported public infrastructure issues.</p>
      </div>

      <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <SummaryCard label="Total Reports" value="3" note="Reports listed below" />
        <SummaryCard label="In Progress" value="1" note="Currently being reviewed" />
        <SummaryCard label="Resolved" value="1" note="Successfully completed" />
      </section>

      <div className="mb-4">
        <h2 className="text-lg font-semibold">Recent Reports</h2>
        <p className="text-sm text-muted-foreground">A quick look at the latest community reports.</p>
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        {reports.map(report => <TaskCard key={report.id} {...report} />)}
      </section>
    </>
  )
}
