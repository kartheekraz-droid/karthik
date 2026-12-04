import { useLanguage } from '../context/LanguageContext'
import { portals } from '../data/mockData'

const footerStats = [
  { label: 'States onboarded', value: '5' },
  { label: 'Active projects tracked', value: '208' },
  { label: 'Parcels on file', value: '12,400+' },
  { label: 'Compensation disbursed', value: '₹184 Cr' },
]

export default function SiteFooter() {
  const { t } = useLanguage()

  return (
    <footer className="mt-20 border-t border-line bg-paper">
      <div className="wrap grid gap-10 py-12 md:grid-cols-4">
        <div>
          <div className="font-serif text-lg font-bold text-navy">NALAMS</div>
          <p className="mt-2 text-sm text-muted">{t('footer.tagline')}</p>
        </div>

        <div>
          <div className="mb-3 text-sm font-semibold text-ink">By the numbers</div>
          <ul className="space-y-1 text-sm text-muted">
            {footerStats.map((s) => (
              <li key={s.label} className="flex justify-between gap-4">
                <span>{s.label}</span>
                <span className="font-semibold text-ink">{s.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-3 text-sm font-semibold text-ink">Portals</div>
          <ul className="space-y-1 text-sm text-muted">
            {portals.map((p) => (
              <li key={p.role}>
                <a href={p.path} className="transition-colors hover:text-navy">
                  {p.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-3 text-sm font-semibold text-ink">Contact</div>
          <ul className="space-y-1 text-sm text-muted">
            <li>support@nalams.gov.in (demo)</li>
            <li>Ministry of Rural Development (demo)</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} NALAMS demo build. Not an official government system.
      </div>
    </footer>
  )
}
