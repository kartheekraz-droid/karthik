export function Badge({ children, tone = 'navy' }: { children: React.ReactNode; tone?: 'navy' | 'saffron' | 'green' | 'red' }) {
  const toneClasses: Record<string, string> = {
    navy: 'bg-navy/10 text-navy',
    saffron: 'bg-saffron/10 text-saffron-deep',
    green: 'bg-green/10 text-green-deep',
    red: 'bg-red/10 text-red',
  }
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${toneClasses[tone]}`}>{children}</span>
}

export function GradeBadge({ grade }: { grade: 'A' | 'B' | 'C' | 'D' }) {
  const gradeTone: Record<string, 'green' | 'saffron' | 'red'> = {
    A: 'green',
    B: 'green',
    C: 'saffron',
    D: 'red',
  }
  return <Badge tone={gradeTone[grade]}>Grade {grade}</Badge>
}
