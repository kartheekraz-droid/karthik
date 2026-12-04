import PortalShell from '../../components/PortalShell'
import StatCard from '../../components/StatCard'
import { Badge } from '../../components/Badge'
import { districtMetrics } from '../../data/mockData'

export default function StateDashboard() {
  return (
    <PortalShell title="State Government" navItems={[{ label: 'Command Center', to: '/state' }]}>
      <h1 className="font-serif text-2xl font-bold text-ink">State Command Center</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Districts tracked" value={districtMetrics.length} accent="navy" />
        <StatCard
          label="Avg. completion"
          value={`${Math.round(districtMetrics.reduce((a, d) => a + d.progress, 0) / districtMetrics.length)}%`}
          accent="green"
        />
        <StatCard label="At risk" value={districtMetrics.filter((d) => d.sla === 'At risk').length} accent="saffron" />
      </div>

      <h2 className="mt-10 mb-3 font-semibold text-ink">District Performance</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {districtMetrics.map((d) => (
          <div key={d.district} className="rounded-card border border-line bg-white p-5 shadow-card transition-transform hover:-translate-y-1">
            <div className="font-semibold text-ink">{d.district}</div>
            <div className="mt-1 text-sm text-muted">{d.project}</div>
            <div className="mt-3 h-2 w-full rounded-full bg-line">
              <div className="h-2 rounded-full bg-navy" style={{ width: `${d.progress}%` }} />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-sm text-muted">{d.progress}% complete</span>
              <Badge tone={d.sla === 'On track' ? 'green' : 'saffron'}>{d.sla}</Badge>
            </div>
          </div>
        ))}
      </div>
    </PortalShell>
  )
}
