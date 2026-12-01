import { useEffect, useState } from 'react'
import api from '../lib/api'
import TaskCard from '../components/TaskCard'

const emptyForm = { title: '', category: 'Road Damage', location: '', description: '', status: 'Pending' }

export default function Complaints() {
  const [tasks, setTasks] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)

  async function loadTasks() {
    try {
      const response = await api.get('/api/tasks')
      setTasks(response.data)
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not load complaints. Check the backend.')
    } finally { setLoading(false) }
  }

  useEffect(() => { loadTasks() }, [])

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setMessage('')
    try {
      if (editingId) await api.put(`/api/tasks/${editingId}`, form)
      else await api.post('/api/tasks', form)
      setForm(emptyForm)
      setEditingId(null)
      setMessage(editingId ? 'Complaint updated.' : 'Complaint created.')
      await loadTasks()
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not save complaint.')
    }
  }

  function startEdit(task) {
    setEditingId(task._id)
    setForm({
      title: task.title || '', category: task.category || 'Road Damage',
      location: task.location || '', description: task.description || '',
      status: task.status || 'Pending'
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function removeTask(id) {
    if (!window.confirm('Delete this complaint?')) return
    try {
      await api.delete(`/api/tasks/${id}`)
      setMessage('Complaint deleted.')
      await loadTasks()
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not delete complaint.')
    }
  }

  const inputClass = 'w-full rounded-md border bg-white p-2 text-sm'
  return (
    <>
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Complaints</h1>
        <p className="mt-1 text-sm text-muted-foreground">Create, view, update and delete public infrastructure reports.</p>
      </div>

      <form onSubmit={handleSubmit} className="mb-6 grid gap-3 rounded-lg border bg-white p-5 sm:grid-cols-2">
        <input className={inputClass} name="title" value={form.title} onChange={handleChange} placeholder="Issue title" minLength="3" maxLength="100" required />
        <select className={inputClass} name="category" value={form.category} onChange={handleChange}>
          <option>Road Damage</option><option>Water Leakage</option><option>Streetlight</option><option>Garbage</option><option>Drainage</option>
        </select>
        <input className={inputClass} name="location" value={form.location} onChange={handleChange} placeholder="Location" minLength="3" maxLength="100" required />
        <select className={inputClass} name="status" value={form.status} onChange={handleChange}>
          <option>Pending</option><option>In Progress</option><option>Resolved</option>
        </select>
        <textarea className={`${inputClass} sm:col-span-2`} name="description" value={form.description} onChange={handleChange} placeholder="Description (at least 10 characters)" minLength="10" maxLength="1000" required />
        <div className="flex gap-2 sm:col-span-2">
          <button className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white" type="submit">{editingId ? 'Update Complaint' : 'Add Complaint'}</button>
          {editingId && <button type="button" className="rounded-md border px-4 py-2 text-sm" onClick={() => { setEditingId(null); setForm(emptyForm) }}>Cancel</button>}
        </div>
      </form>

      {message && <p role="status" className="mb-4 text-sm text-blue-700">{message}</p>}
      {loading ? <p>Loading complaints...</p> : tasks.length === 0 ? <p>No complaints yet. Add your first complaint above.</p> : (
        <div className="grid gap-4 lg:grid-cols-2">
          {tasks.map(task => (
            <div key={task._id} className="rounded-lg">
              <TaskCard title={task.title} location={`${task.category} · ${task.location}`} status={task.status} date={new Date(task.createdAt).toLocaleDateString()} />
              <p className="mt-2 text-sm text-slate-600">{task.description}</p>
              <div className="mt-2 flex gap-2">
                <button onClick={() => startEdit(task)} className="rounded border px-3 py-1 text-sm">Edit</button>
                <button onClick={() => removeTask(task._id)} className="rounded border border-red-300 px-3 py-1 text-sm text-red-600">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
