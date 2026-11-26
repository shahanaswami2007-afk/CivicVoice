import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import TaskCard from './components/TaskCard'
import { Card, CardContent, CardHeader, CardTitle } from './components/ui/card'
import { Button } from './components/ui/button'

const initialReports = [
  { id: 1, title: 'Street light not working', location: 'Gandhipuram', status: 'In Progress', date: 'Today' },
  { id: 2, title: 'Road damage reported', location: 'Peelamedu', status: 'Pending', date: 'Yesterday' },
  { id: 3, title: 'Garbage collection issue', location: 'Saibaba Colony', status: 'Resolved', date: '22 Nov 2026' },
]

function SummaryCard({ label, value, note }) {
  return (
    <Card>
      <CardHeader className="pb-2"><CardTitle className="text-sm font-medium text-muted-foreground">{label}</CardTitle></CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold">{value}</p>
        <p className="mt-1 text-xs text-muted-foreground">{note}</p>
      </CardContent>
    </Card>
  )
}

export default function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [reports, setReports] = useState([])

  useEffect(() => {
    setReports(initialReports)
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="md:flex">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <main className="min-w-0 flex-1 p-5 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">{activePage}</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {activePage === 'Dashboard' ? 'Overview of reported public infrastructure issues.' : `View ${activePage.toLowerCase()} information.`}
              </p>
            </div>
            <Button onClick={() => setActivePage('Dashboard')} variant="outline" size="sm">Dashboard</Button>
          </div>

          {activePage === 'Dashboard' ? (
            <>
              <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                <SummaryCard label="Total Reports" value={reports.length} note="Reports listed below" />
                <SummaryCard label="In Progress" value={reports.filter(r => r.status === 'In Progress').length} note="Currently being reviewed" />
                <SummaryCard label="Resolved" value={reports.filter(r => r.status === 'Resolved').length} note="Successfully completed" />
              </section>
              <div className="mb-4">
                <h2 className="text-lg font-semibold">Recent Reports</h2>
                <p className="text-sm text-muted-foreground">A quick look at the latest community reports.</p>
              </div>
              <section className="grid gap-4 lg:grid-cols-2">
                {reports.map(report => <TaskCard key={report.id} {...report} />)}
              </section>
            </>
          ) : (
            <Card>
              <CardHeader><CardTitle>{activePage}</CardTitle></CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {activePage === 'Complaints'
                  ? 'The reports submitted by the community are displayed on the dashboard.'
                  : 'Basic dashboard settings will be available here.'}
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  )
}
