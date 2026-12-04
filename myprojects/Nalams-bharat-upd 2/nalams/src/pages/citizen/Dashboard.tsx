import PortalShell from '../../components/PortalShell'
import { citizenParcels } from '../../data/mockData'

const timelineSteps = [
  'Notification',
  'Survey',
  'Draft Award',
  'Objections',
  'Final Award',
  'Compensation',
  'Possession',
]

export default function CitizenDashboard() {
  const parcel = citizenParcels[0]

  return (
    <PortalShell
      title="Citizen / Landowner"
      navItems={[
        { label: 'My Lands', to: '/citizen' },
        { label: 'Documents', to: '/citizen' },
        { label: 'Raise Grievance', to: '/citizen' },
      ]}
    >
      <h1 className="font-serif text-2xl font-bold text-ink">My Lands</h1>

      <div className="mt-6 rounded-card border border-line bg-white p-6 shadow-card">
        <div className="flex items-center justify-between">
          <div>
            <div className="font-semibold text-ink">{parcel.parcel}</div>
            <div className="text-sm text-muted">{parcel.project}</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted">Compensation</div>
            <div className="font-semibold text-ink">₹{parcel.compensation.toLocaleString('en-IN')}</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {timelineSteps.map((step, i) => {
            const done = step === parcel.stage || timelineSteps.indexOf(parcel.stage) > i
            return (
              <span
                key={step}
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  done ? 'bg-green/10 text-green-deep' : 'bg-line text-muted'
                }`}
              >
                {step}
              </span>
            )
          })}
        </div>
      </div>
    </PortalShell>
  )
}
