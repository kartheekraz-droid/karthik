import PortalShell from '../../components/PortalShell'
import StatCard from '../../components/StatCard'
import { GradeBadge } from '../../components/Badge'
import { useCentralStatePerformance } from '../../hooks/useNalamsData'
import { stateMetrics } from '../../data/mockData'

export default function CentralDashboard() {
  const { usingMock } = useCentralStatePerformance()

  const totalProjects = stateMetrics.reduce((a, s) => a + s.activeProjects, 0)
  const totalDisputes = stateMetrics.reduce((a, s) => a + s.disputes, 0)

  return (
    <PortalShell
      title="Central Government"
      navItems={[
        { label: 'Command Center', to: '/central' },
        { label: 'State Performance', to: '/central' },
      ]}
    >
      <h1 className="font-serif text-2xl font-bold text-ink">National Command Center</h1>
      {usingMock && <p className="mt-1 text-xs text-muted">Showing demo data (Supabase not connected).</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="States onboarded" value={stateMetrics.length} accent="navy" />
        <StatCard label="Active projects" value={totalProjects} accent="saffron" />
        <StatCard label="Open disputes" value={totalDisputes} accent="green" />
      </div>

      <h2 className="mt-10 mb-3 font-semibold text-ink">State Performance</h2>
      <div className="overflow-hidden rounded-card border border-line bg-white">
        <table className="w-full text-sm">
          <thead className="bg-paper text-left text-muted">
            <tr>
              <th className="px-4 py-3">State</th>
              <th className="px-4 py-3">Active Projects</th>
              <th className="px-4 py-3">Disputes</th>
              <th className="px-4 py-3">Completion</th>
              <th className="px-4 py-3">Grade</th>
            </tr>
          </thead>
          <tbody>
            {stateMetrics.map((s) => (
              <tr key={s.state} className="border-t border-line transition-colors hover:bg-navy/5">
                <td className="px-4 py-3 font-medium text-ink">{s.state}</td>
                <td className="px-4 py-3">{s.activeProjects}</td>
                <td className="px-4 py-3">{s.disputes}</td>
                <td className="px-4 py-3">{s.completion}%</td>
                <td className="px-4 py-3">
                  <GradeBadge grade={s.grade as 'A' | 'B' | 'C' | 'D'} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalShell>
  )
}
