import { Link } from 'react-router-dom'
import { useMemo } from 'react'
import { useJobs } from '../context/JobContext'
import StatCard from '../components/StatCard'
import StatusBadge from '../components/StatusBadge'
import { STATUSES } from '../utils/constants'
import { formatDate, getStatusCounts } from '../utils/helpers'

export default function Dashboard() {
  const { jobs } = useJobs()
  const counts = useMemo(() => getStatusCounts(jobs), [jobs])

  const total = jobs.length
  const active = counts.applied + counts.interview + counts.wishlist
  const successRate = total ? Math.round(((counts.offer) / total) * 100) : 0

  const recent = useMemo(
    () =>
      [...jobs]
        .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
        .slice(0, 5),
    [jobs]
  )

  const maxCount = Math.max(...Object.values(counts), 1)

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="mt-1 text-slate-500">Overview of your job search progress</p>
        </div>
        <Link
          to="/applications"
          className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          + Add application
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total applications" value={total} subtext={`${active} active`} accent="indigo" />
        <StatCard label="Interviews" value={counts.interview} subtext="In progress" accent="amber" />
        <StatCard label="Offers" value={counts.offer} subtext="Congratulations!" accent="emerald" />
        <StatCard label="Response rate" value={`${successRate}%`} subtext="Offers / total" accent="blue" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900">Pipeline breakdown</h2>
          <div className="mt-6 space-y-4">
            {STATUSES.map((status) => {
              const count = counts[status.id]
              const width = `${(count / maxCount) * 100}%`
              return (
                <div key={status.id}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="font-medium text-slate-700">{status.label}</span>
                    <span className="text-slate-500">{count}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                      style={{ width: count ? width : '0%' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Recently updated</h2>
            <Link to="/applications" className="text-sm font-medium text-indigo-600 hover:text-indigo-800">
              View all →
            </Link>
          </div>
          {recent.length === 0 ? (
            <p className="mt-8 text-center text-sm text-slate-500">No applications yet. Add your first one!</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-100">
              {recent.map((job) => (
                <li key={job.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate font-medium text-slate-900">{job.role}</p>
                    <p className="truncate text-sm text-slate-500">
                      {job.company} · {formatDate(job.appliedDate)}
                    </p>
                  </div>
                  <StatusBadge status={job.status} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
