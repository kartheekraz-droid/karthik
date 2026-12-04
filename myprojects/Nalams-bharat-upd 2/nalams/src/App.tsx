import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import RequireAuth from './components/RequireAuth'
import CentralDashboard from './pages/central/Dashboard'
import StateDashboard from './pages/state/Dashboard'
import CollectorDashboard from './pages/collector/Dashboard'
import PiaDashboard from './pages/pia/Dashboard'
import FieldDashboard from './pages/field/Dashboard'
import CitizenDashboard from './pages/citizen/Dashboard'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      <Route
        path="/central"
        element={
          <RequireAuth role="central">
            <CentralDashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/state"
        element={
          <RequireAuth role="state">
            <StateDashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/collector"
        element={
          <RequireAuth role="collector">
            <CollectorDashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/pia"
        element={
          <RequireAuth role="pia">
            <PiaDashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/field"
        element={
          <RequireAuth role="field">
            <FieldDashboard />
          </RequireAuth>
        }
      />
      <Route
        path="/citizen"
        element={
          <RequireAuth role="citizen">
            <CitizenDashboard />
          </RequireAuth>
        }
      />
    </Routes>
  )
}
