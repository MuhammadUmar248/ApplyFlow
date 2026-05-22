import { STATUSES } from '../utils/constants'
import { useJobs } from '../context/JobContext'
import JobCard from './JobCard'

const columnColors = {
  wishlist: 'border-t-slate-400',
  applied: 'border-t-blue-500',
  interview: 'border-t-amber-500',
  offer: 'border-t-emerald-500',
  rejected: 'border-t-rose-500',
}

export default function KanbanBoard({ jobs, onEdit, onDelete }) {
  const { updateStatus } = useJobs()

  function handleDrop(e, statusId) {
    e.preventDefault()
    const jobId = e.dataTransfer.getData('jobId')
    if (jobId) updateStatus(jobId, statusId)
  }

  function handleDragStart(e, jobId) {
    e.dataTransfer.setData('jobId', jobId)
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {STATUSES.map((status) => {
        const columnJobs = jobs.filter((j) => j.status === status.id)
        return (
          <div
            key={status.id}
            className={`flex min-h-[280px] flex-col rounded-xl border border-slate-200 border-t-4 bg-slate-50/80 ${columnColors[status.id]}`}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, status.id)}
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-3 py-3 rounded-t-xl">
              <h3 className="text-sm font-semibold text-slate-800">{status.label}</h3>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                {columnJobs.length}
              </span>
            </div>
            <div className="flex-1 space-y-2 overflow-y-auto p-2">
              {columnJobs.length === 0 ? (
                <p className="py-8 text-center text-xs text-slate-400">Drop jobs here</p>
              ) : (
                columnJobs.map((job) => (
                  <div
                    key={job.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, job.id)}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <JobCard job={job} onEdit={onEdit} onDelete={onDelete} compact />
                  </div>
                ))
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
