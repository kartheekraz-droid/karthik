import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export default function SiteHeader() {
  const { lang, setLang, t } = useLanguage()

  return (
    <header className="wrap flex items-center justify-between py-6">
      <Link to="/" className="font-serif text-xl font-bold text-navy">
        NALAMS
      </Link>

      <div className="flex items-center gap-3">
        <select
          value={lang}
          onChange={(e) => setLang(e.target.value as 'en' | 'hi' | 'te')}
          className="rounded-full border border-line bg-white px-3 py-1.5 text-sm text-ink"
          aria-label="Language"
        >
          <option value="en">EN</option>
          <option value="hi">HI</option>
          <option value="te">TE</option>
        </select>

        <Link to="/login" className="rounded-full border border-navy px-4 py-2 text-sm font-semibold text-navy transition-colors hover:bg-navy/5">
          {t('nav.login')}
        </Link>

        <Link
          to="/signup"
          className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-navy-2"
        >
          {t('nav.signup')}
        </Link>
      </div>
    </header>
  )
}
