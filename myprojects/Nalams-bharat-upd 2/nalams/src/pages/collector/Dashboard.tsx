import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import PortalShell from '../../components/PortalShell'
import { Badge } from '../../components/Badge'
import { approvalQueue } from '../../data/mockData'

const demoParcels = [
  { id: 'SY-221/A', lat: 16.516, lng: 80.633, village: 'Ibrahimpatnam' },
  { id: 'SY-98/B', lat: 16.431, lng: 80.549, village: 'Mangalagiri' },
  { id: 'SY-44', lat: 16.487, lng: 80.608, village: 'Tadepalli' },
]

export default function CollectorDashboard() {
  return (
    <PortalShell
      title="District / Collector"
      navItems={[
        { label: 'Command Center', to: '/collector' },
        { label: 'GIS Map', to: '/collector' },
        { label: 'Approvals', to: '/collector' },
      ]}
    >
      <h1 className="font-serif text-2xl font-bold text-ink">Acquisition Map</h1>

      <div className="mt-4 h-80 overflow-hidden rounded-card border border-line">
        <MapContainer center={[16.487, 80.608]} zoom={11} className="h-full w-full">
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {demoParcels.map((p) => (
            <Marker key={p.id} position={[p.lat, p.lng]}>
              <Popup>
                {p.id} — {p.village}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <h2 className="mt-10 mb-3 font-semibold text-ink">Pending Approvals</h2>
      <div className="overflow-hidden rounded-card border border-line bg-white">
        <table className="w-full text-sm">
          <thead className="bg-paper text-left text-muted">
            <tr>
              <th className="px-4 py-3">Case</th>
              <th className="px-4 py-3">Parcel</th>
              <th className="px-4 py-3">Risk</th>
              <th className="px-4 py-3">Days Open</th>
            </tr>
          </thead>
          <tbody>
            {approvalQueue.map((a) => (
              <tr key={a.id} className="border-t border-line transition-colors hover:bg-navy/5">
                <td className="px-4 py-3 font-medium text-ink">{a.id}</td>
                <td className="px-4 py-3">{a.parcel}</td>
                <td className="px-4 py-3">
                  <Badge tone={a.risk === 'High' ? 'red' : a.risk === 'Medium' ? 'saffron' : 'green'}>{a.risk}</Badge>
                </td>
                <td className="px-4 py-3">{a.daysOpen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PortalShell>
  )
}
