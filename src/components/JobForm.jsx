import { useState } from 'react'
import { EMPTY_JOB, STATUSES } from '../utils/constants'
import { validateJob } from '../utils/helpers'

export default function JobForm({ initialData, onSubmit, onCancel, submitLabel = 'Save' }) {
  const [form, setForm] = useState({ ...EMPTY_JOB, ...initialData })
  const [errors, setErrors] = useState({})

  function handleChange(e) {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const validation = validateJob(form)
    if (Object.keys(validation).length) {
      setErrors(validation)
      return
    }
    onSubmit({
      company: form.company.trim(),
      role: form.role.trim(),
      location: form.location.trim(),
      jobUrl: form.jobUrl.trim(),
      salary: form.salary.trim(),
      appliedDate: form.appliedDate,
      notes: form.notes.trim(),
      status: form.status,
    })
  }

  const inputClass =
    'w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20'
  const errorClass = 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Company *</label>
          <input
            name="company"
            value={form.company}
            onChange={handleChange}
            className={`${inputClass} ${errors.company ? errorClass : ''}`}
            placeholder="e.g. Google"
          />
          {errors.company && <p className="mt-1 text-xs text-rose-600">{errors.company}</p>}
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Job title *</label>
          <input
            name="role"
            value={form.role}
            onChange={handleChange}
            className={`${inputClass} ${errors.role ? errorClass : ''}`}
            placeholder="e.g. Frontend Developer Intern"
          />
          {errors.role && <p className="mt-1 text-xs text-rose-600">{errors.role}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Location</label>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            className={inputClass}
            placeholder="Remote, Lahore, Hybrid..."
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Status</label>
          <select name="status" value={form.status} onChange={handleChange} className={inputClass}>
            {STATUSES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Date applied</label>
          <input
            type="date"
            name="appliedDate"
            value={form.appliedDate}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700">Salary / range</label>
          <input
            name="salary"
            value={form.salary}
            onChange={handleChange}
            className={inputClass}
            placeholder="Optional"
          />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Job posting URL</label>
        <input
          type="url"
          name="jobUrl"
          value={form.jobUrl}
          onChange={handleChange}
          className={inputClass}
          placeholder="https://..."
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700">Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          rows={3}
          className={inputClass}
          placeholder="Interview dates, recruiter name, follow-up reminders..."
        />
      </div>

      <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  )
}
