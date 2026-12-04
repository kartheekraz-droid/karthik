import PortalShell from '../../components/PortalShell'
import { Badge } from '../../components/Badge'
import { fieldQueue } from '../../data/mockData'

export default function FieldDashboard() {
  return (
    <PortalShell
      title="Field Officer"
      navItems={[
        { label: 'Verification Queue', to: '/field' },
        { label: 'Inspection Form', to: '/field' },
      ]}
    >
      <h1 className="font-serif text-2xl font-bold text-ink">Verification Queue</h1>

      <div className="mt-6 space-y-3">
        {fieldQueue.map((f) => (
          <div
            key={f.task}
            className="flex items-center justify-between rounded-card border border-line bg-white p-4 shadow-card transition-transform hover:-translate-y-0.5"
          >
            <div>
              <div className="font-medium text-ink">{f.task}</div>
              <div className="text-sm text-muted">{f.parcel}</div>
            </div>
            <div className="flex items-center gap-3">
              <Badge tone={f.priority === 'High' ? 'red' : 'saffron'}>{f.priority}</Badge>
              <span className="text-sm text-muted">Due in {f.due}</span>
              <button className="rounded-full bg-navy px-4 py-1.5 text-sm font-semibold text-white">Verify</button>
            </div>
          </div>
        ))}
      </div>
    </PortalShell>
  )
}
