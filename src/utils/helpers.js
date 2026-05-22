import { STATUSES } from './constants'

export function generateId() {
  return `job-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function formatDate(dateStr) {
  if (!dateStr) return '—'
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function getStatusCounts(jobs) {
  return STATUSES.reduce((acc, { id }) => {
    acc[id] = jobs.filter((j) => j.status === id).length
    return acc
  }, {})
}

export function filterJobs(jobs, { search, status }) {
  const term = search.trim().toLowerCase()
  return jobs.filter((job) => {
    const matchesStatus = status === 'all' || job.status === status
    const matchesSearch =
      !term ||
      job.company.toLowerCase().includes(term) ||
      job.role.toLowerCase().includes(term) ||
      job.location.toLowerCase().includes(term)
    return matchesStatus && matchesSearch
  })
}

export function sortJobs(jobs, sortBy) {
  const copy = [...jobs]
  switch (sortBy) {
    case 'company':
      return copy.sort((a, b) => a.company.localeCompare(b.company))
    case 'oldest':
      return copy.sort((a, b) => new Date(a.appliedDate || a.createdAt) - new Date(b.appliedDate || b.createdAt))
    case 'newest':
    default:
      return copy.sort((a, b) => new Date(b.appliedDate || b.createdAt) - new Date(a.appliedDate || a.createdAt))
  }
}

export function validateJob(form) {
  const errors = {}
  if (!form.company.trim()) errors.company = 'Company name is required'
  if (!form.role.trim()) errors.role = 'Job title is required'
  if (!form.status) errors.status = 'Status is required'
  return errors
}
