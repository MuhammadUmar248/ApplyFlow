import { formatDate } from '../utils/helpers'
import StatusBadge from './StatusBadge'

export default function JobCard({ job, onEdit, onDelete, compact = false }) {
  return (
    <article
      className={`group rounded-xl border border-slate-200 bg-white shadow-sm transition hover:border-indigo-200 hover:shadow-md ${
        compact ? 'p-3' : 'p-5'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className={`truncate font-semibold text-slate-900 ${compact ? 'text-sm' : 'text-base'}`}>
            {job.role}
          </h3>
          <p className={`truncate text-slate-600 ${compact ? 'text-xs' : 'text-sm'}`}>{job.company}</p>
        </div>
        {!compact && <StatusBadge status={job.status} />}
      </div>

      {!compact && (
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-500">
          {job.location && <span>📍 {job.location}</span>}
          {job.appliedDate && <span>📅 {formatDate(job.appliedDate)}</span>}
          {job.salary && <span>💰 {job.salary}</span>}
        </div>
      )}

      {job.notes && !compact && (
        <p className="mt-3 line-clamp-2 text-sm text-slate-500">{job.notes}</p>
      )}

      <div className={`flex items-center gap-2 ${compact ? 'mt-2' : 'mt-4'}`}>
        {job.jobUrl && (
          <a
            href={job.jobUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-indigo-600 hover:text-indigo-800"
            onClick={(e) => e.stopPropagation()}
          >
            View posting →
          </a>
        )}
        <div className="ml-auto flex gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onEdit(job)}
            className="rounded-md px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-100"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(job.id)}
            className="rounded-md px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50"
          >
            Delete
          </button>
        </div>
      </div>

      {compact && (
        <div className="mt-2">
          <StatusBadge status={job.status} size="lg" />
        </div>
      )}
    </article>
  )
}
