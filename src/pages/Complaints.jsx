import TaskCard from '../components/TaskCard'

const complaints = [
  { id: 1, title: 'Street light not working', location: 'Gandhipuram', status: 'In Progress', date: 'Today' },
  { id: 2, title: 'Road damage reported', location: 'Peelamedu', status: 'Pending', date: 'Yesterday' },
  { id: 3, title: 'Garbage collection issue', location: 'Saibaba Colony', status: 'Resolved', date: '22 Nov 2026' },
]

export default function Complaints() {
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Complaints</h1>
        <p className="mt-1 text-sm text-muted-foreground">Reported public infrastructure issues.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {complaints.map(complaint => <TaskCard key={complaint.id} {...complaint} />)}
      </div>
    </>
  )
}
