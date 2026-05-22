import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { JobProvider } from './context/JobContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Applications from './pages/Applications'

export default function App() {
  return (
    <JobProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="applications" element={<Applications />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </JobProvider>
  )
}
