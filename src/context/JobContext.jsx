import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { generateId } from '../utils/helpers'
import { getInitialJobs, saveJobs } from '../utils/storage'

const JobContext = createContext(null)

function jobReducer(state, action) {
  switch (action.type) {
    case 'SET_JOBS':
      return action.payload
    case 'ADD_JOB': {
      const now = new Date().toISOString()
      const job = {
        ...action.payload,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      }
      return [job, ...state]
    }
    case 'UPDATE_JOB':
      return state.map((job) =>
        job.id === action.payload.id
          ? { ...job, ...action.payload, updatedAt: new Date().toISOString() }
          : job
      )
    case 'DELETE_JOB':
      return state.filter((job) => job.id !== action.payload)
    case 'UPDATE_STATUS':
      return state.map((job) =>
        job.id === action.payload.id
          ? { ...job, status: action.payload.status, updatedAt: new Date().toISOString() }
          : job
      )
    case 'CLEAR_ALL':
      return []
    default:
      return state
  }
}

export function JobProvider({ children }) {
  const [jobs, dispatch] = useReducer(jobReducer, [], () => getInitialJobs())

  useEffect(() => {
    saveJobs(jobs)
  }, [jobs])

  const actions = useMemo(
    () => ({
      addJob: (job) => dispatch({ type: 'ADD_JOB', payload: job }),
      updateJob: (job) => dispatch({ type: 'UPDATE_JOB', payload: job }),
      deleteJob: (id) => dispatch({ type: 'DELETE_JOB', payload: id }),
      updateStatus: (id, status) => dispatch({ type: 'UPDATE_STATUS', payload: { id, status } }),
      setJobs: (list) => dispatch({ type: 'SET_JOBS', payload: list }),
      clearAll: () => dispatch({ type: 'CLEAR_ALL' }),
    }),
    []
  )

  const value = useMemo(() => ({ jobs, ...actions }), [jobs, actions])

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>
}

export function useJobs() {
  const ctx = useContext(JobContext)
  if (!ctx) throw new Error('useJobs must be used within JobProvider')
  return ctx
}
