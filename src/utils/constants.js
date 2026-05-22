export const STORAGE_KEY = 'applyflow_jobs'

export const STATUSES = [
  { id: 'wishlist', label: 'Wishlist', color: 'slate' },
  { id: 'applied', label: 'Applied', color: 'blue' },
  { id: 'interview', label: 'Interview', color: 'amber' },
  { id: 'offer', label: 'Offer', color: 'emerald' },
  { id: 'rejected', label: 'Rejected', color: 'rose' },
]

export const STATUS_MAP = Object.fromEntries(STATUSES.map((s) => [s.id, s]))

export const EMPTY_JOB = {
  company: '',
  role: '',
  location: '',
  jobUrl: '',
  salary: '',
  appliedDate: '',
  notes: '',
  status: 'applied',
}

export const SAMPLE_JOBS = [
  {
    id: 'sample-1',
    company: 'TechCorp',
    role: 'Frontend Developer Intern',
    location: 'Remote',
    jobUrl: 'https://example.com/jobs/1',
    salary: '',
    appliedDate: '2026-05-01',
    notes: 'Referred by alumni. Follow up in 2 weeks.',
    status: 'interview',
    createdAt: '2026-05-01T10:00:00.000Z',
    updatedAt: '2026-05-15T10:00:00.000Z',
  },
  {
    id: 'sample-2',
    company: 'StartupXYZ',
    role: 'React Developer',
    location: 'Lahore, Pakistan',
    jobUrl: '',
    salary: 'PKR 80,000',
    appliedDate: '2026-04-20',
    notes: 'Applied via LinkedIn.',
    status: 'applied',
    createdAt: '2026-04-20T10:00:00.000Z',
    updatedAt: '2026-04-20T10:00:00.000Z',
  },
  {
    id: 'sample-3',
    company: 'DesignHub',
    role: 'Junior Frontend Engineer',
    location: 'Hybrid',
    jobUrl: 'https://example.com/jobs/3',
    salary: '',
    appliedDate: '2026-03-10',
    notes: 'Waiting for HR response.',
    status: 'rejected',
    createdAt: '2026-03-10T10:00:00.000Z',
    updatedAt: '2026-04-01T10:00:00.000Z',
  },
]
