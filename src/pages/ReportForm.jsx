import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'

const reportSchema = z.object({
  title: z.string().trim().min(3, 'Please enter at least 3 characters for the title.'),
  category: z.string().min(1, 'Please select an issue category.'),
  location: z.string().trim().min(3, 'Please enter a valid location.'),
  description: z.string().trim().min(10, 'Please enter at least 10 characters for the description.'),
}).strict()

export default function ReportForm() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(reportSchema),
  })

  function onSubmit(data) {
    console.log(data)
    setSubmitted(true)
    reset()
  }

  const inputClass = 'w-full rounded-md border bg-white p-2 text-sm outline-none focus:ring-2 focus:ring-blue-200'

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900">Report an Issue</h1>
        <p className="mt-1 text-sm text-muted-foreground">Enter the details of the public infrastructure issue.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-lg border bg-white p-5 sm:p-6" noValidate>
        <div>
          <label htmlFor="title" className="mb-1 block text-sm font-medium">Issue Title</label>
          <input id="title" {...register('title')} className={inputClass} placeholder="Enter issue title" aria-invalid={!!errors.title} />
          {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>}
        </div>

        <div>
          <label htmlFor="category" className="mb-1 block text-sm font-medium">Category</label>
          <select id="category" {...register('category')} className={inputClass} aria-invalid={!!errors.category}>
            <option value="">Select category</option>
            <option value="Road Damage">Road Damage</option>
            <option value="Water Leakage">Water Leakage</option>
            <option value="Streetlight">Streetlight</option>
            <option value="Garbage">Garbage Overflow</option>
            <option value="Drainage">Drainage</option>
          </select>
          {errors.category && <p className="mt-1 text-sm text-red-600">{errors.category.message}</p>}
        </div>

        <div>
          <label htmlFor="location" className="mb-1 block text-sm font-medium">Location</label>
          <input id="location" {...register('location')} className={inputClass} placeholder="Enter location" aria-invalid={!!errors.location} />
          {errors.location && <p className="mt-1 text-sm text-red-600">{errors.location.message}</p>}
        </div>

        <div>
          <label htmlFor="description" className="mb-1 block text-sm font-medium">Description</label>
          <textarea id="description" {...register('description')} rows="4" className={inputClass} placeholder="Describe the issue" aria-invalid={!!errors.description} />
          {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description.message}</p>}
        </div>

        <button type="submit" className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90">
          Submit Report
        </button>

        {submitted && <p role="status" className="text-sm text-green-700">Report submitted successfully!</p>}
      </form>
    </div>
  )
}
