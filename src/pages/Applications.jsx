import { useRef, useState, useMemo } from 'react'
import { useJobs } from '../context/JobContext'
import SearchFilter from '../components/SearchFilter'
import JobCard from '../components/JobCard'
import KanbanBoard from '../components/KanbanBoard'
import JobForm from '../components/JobForm'
import Modal from '../components/Modal'
import EmptyState from '../components/EmptyState'
import { filterJobs, sortJobs } from '../utils/helpers'
import { exportJobsJson, parseImportedFile } from '../utils/storage'

export default function Applications() {
  const { jobs, addJob, updateJob, deleteJob, setJobs, clearAll } = useJobs()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [view, setView] = useState('list')
  const [modal, setModal] = useState(null)
  const fileInputRef = useRef(null)

  const filtered = useMemo(
    () => sortJobs(filterJobs(jobs, { search, status }), sortBy),
    [jobs, search, status, sortBy]
  )

  function openAdd() {
    setModal({ type: 'add' })
  }

  function openEdit(job) {
    setModal({ type: 'edit', job })
  }

  function closeModal() {
    setModal(null)
  }

  function handleAdd(data) {
    addJob(data)
    closeModal()
  }

  function handleUpdate(data) {
    updateJob({ ...modal.job, ...data })
    closeModal()
  }

  function handleDelete(id) {
    if (window.confirm('Delete this application?')) deleteJob(id)
  }

  function handleExport() {
    exportJobsJson(jobs)
  }

  async function handleImport(e) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const imported = await parseImportedFile(file)
      const normalized = imported.map((job) => ({
        id: job.id || `import-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        company: job.company || '',
        role: job.role || '',
        location: job.location || '',
        jobUrl: job.jobUrl || '',
        salary: job.salary || '',
        appliedDate: job.appliedDate || '',
        notes: job.notes || '',
        status: job.status || 'applied',
        createdAt: job.createdAt || new Date().toISOString(),
        updatedAt: job.updatedAt || new Date().toISOString(),
      }))
      if (window.confirm(`Import ${normalized.length} applications? This will replace current data.`)) {
        setJobs(normalized)
      }
    } catch (err) {
      alert(err.message)
    }
    e.target.value = ''
  }

  function handleClear() {
    if (window.confirm('Clear all applications? This cannot be undone.')) clearAll()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Applications</h1>
          <p className="mt-1 text-slate-500">
            {filtered.length} of {jobs.length} application{jobs.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleExport}
            disabled={!jobs.length}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
          >
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Import JSON
          </button>
          <input ref={fileInputRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
          <button
            type="button"
            onClick={openAdd}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            + Add application
          </button>
        </div>
      </div>

      <SearchFilter
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        sortBy={sortBy}
        onSortChange={setSortBy}
        view={view}
        onViewChange={setView}
      />

      {jobs.length === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Start tracking your internship and job applications. Your data is saved locally in your browser."
          action={
            <button
              type="button"
              onClick={openAdd}
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
            >
              Add your first application
            </button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="No matches found"
          description="Try adjusting your search or filter criteria."
        />
      ) : view === 'board' ? (
        <KanbanBoard jobs={filtered} onEdit={openEdit} onDelete={handleDelete} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((job) => (
            <JobCard key={job.id} job={job} onEdit={openEdit} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {jobs.length > 0 && (
        <p className="text-center text-xs text-slate-400">
          <button type="button" onClick={handleClear} className="text-rose-500 hover:underline">
            Clear all data
          </button>
        </p>
      )}

      {modal?.type === 'add' && (
        <Modal title="Add application" onClose={closeModal}>
          <JobForm onSubmit={handleAdd} onCancel={closeModal} submitLabel="Add application" />
        </Modal>
      )}

      {modal?.type === 'edit' && (
        <Modal title="Edit application" onClose={closeModal}>
          <JobForm
            initialData={modal.job}
            onSubmit={handleUpdate}
            onCancel={closeModal}
            submitLabel="Save changes"
          />
        </Modal>
      )}
    </div>
  )
}
