import { STATUS_MAP } from '../utils/constants'

const colorClasses = {
  slate: 'bg-slate-100 text-slate-700 ring-slate-200',
  blue: 'bg-blue-50 text-blue-700 ring-blue-100',
  amber: 'bg-amber-50 text-amber-800 ring-amber-100',
  emerald: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
  rose: 'bg-rose-50 text-rose-700 ring-rose-100',
}

export default function StatusBadge({ status, size = 'sm' }) {
  const config = STATUS_MAP[status] || STATUS_MAP.applied
  const sizeClass = size === 'lg' ? 'px-3 py-1 text-sm' : 'px-2 py-0.5 text-xs'

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ring-1 ring-inset ${colorClasses[config.color]} ${sizeClass}`}
    >
      {config.label}
    </span>
  )
}
