interface StatCardProps {
  label: string
  value: string | number
  accent?: 'saffron' | 'green' | 'navy'
}

const accentClasses: Record<string, string> = {
  saffron: 'border-saffron',
  green: 'border-green',
  navy: 'border-navy',
}

export default function StatCard({ label, value, accent = 'navy' }: StatCardProps) {
  return (
    <div
      className={`rounded-card border-l-4 bg-white p-5 shadow-card transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg ${accentClasses[accent]}`}
    >
      <div className="text-3xl font-bold text-ink">{value}</div>
      <div className="mt-1 text-sm text-muted">{label}</div>
    </div>
  )
}
