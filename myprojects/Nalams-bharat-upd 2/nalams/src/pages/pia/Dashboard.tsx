import PortalShell from '../../components/PortalShell'
import StatCard from '../../components/StatCard'
import { usePiaProjects, usePiaLandowners } from '../../hooks/useNalamsData'
import { piaProjects, landowners } from '../../data/mockData'

export default function PiaDashboard() {
  usePiaProjects()
  usePiaLandowners()

  const totalLand = piaProjects.reduce((a, p) => a + p.totalLand, 0)
  const totalAcquired = piaProjects.reduce((a, p) => a + p.acquiredLand, 0)

  return (
    <PortalShell
      title="Project Implementing Agency"
      navItems={[
        { label: 'Dashboard', to: '/pia' },
        { label: 'Projects', to: '/pia' },
        { label: 'Landowners', to: '/pia' },
        { label: 'Documents', to: '/pia' },
        { label: 'Grievances', to: '/pia' },
      ]}
    >
      <h1 className="font-serif text-2xl font-bold text-ink">PIA Dashboard</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Total land (ha)" value={totalLand} accent="navy" />
        <StatCard label="Acquired (ha)" value={totalAcquired} accent="green" />
        <StatCard label="Landowners on file" value={landowners.length} accent="saffron" />
      </div>

      <h2 className="mt-10 mb-3 font-semibold text-ink">Projects</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {piaProjects.map((p) => (
          <div key={p.code} className="rounded-card border border-line bg-white p-5 shadow-card transition-transform hover:-translate-y-1">
            <div className="font-semibold text-ink">{p.name}</div>
            <div className="text-sm text-muted">{p.code}</div>
            <div className="mt-3 h-2 w-full rounded-full bg-line">
              <div className="h-2 rounded-full bg-green" style={{ width: `${(p.acquiredLand / p.totalLand) * 100}%` }} />
            </div>
            <div className="mt-2 text-sm text-muted">
              {p.acquiredLand} / {p.totalLand} ha acquired
            </div>
          </div>
        ))}
      </div>
    </PortalShell>
  )
}
