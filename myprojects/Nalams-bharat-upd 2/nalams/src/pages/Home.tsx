import { useNavigate } from 'react-router-dom'
import SiteHeader from '../components/SiteHeader'
import SiteFooter from '../components/SiteFooter'
import FlipCard from '../components/FlipCard'
import { featureHighlights, portals } from '../data/mockData'
import { useLanguage } from '../context/LanguageContext'

export default function Home() {
  const { t } = useLanguage()
  const navigate = useNavigate()

  return (
    <div>
      <SiteHeader />

      <section className="wrap py-10">
        <p className="text-sm font-bold uppercase tracking-widest text-saffron-deep">
          Saffron · White · Green · Navy Chakra
        </p>
        <h1 className="mt-3 max-w-3xl font-serif text-5xl font-bold leading-tight text-ink">
          {t('home.title')}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{t('home.subtitle')}</p>
      </section>

      <section className="wrap py-10">
        <h2 className="mb-6 font-serif text-2xl font-bold text-ink">{t('home.featuresTitle')}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featureHighlights.map((f) => (
            <FlipCard key={f.key} image={f.image} title={f.title} blurb={f.blurb} />
          ))}
        </div>
      </section>

      <section className="wrap py-10">
        <h2 className="mb-6 font-serif text-2xl font-bold text-ink">{t('home.portalsTitle')}</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {portals.map((p) => (
            <FlipCard
              key={p.role}
              image={p.image}
              title={p.name}
              blurb={p.blurb}
              ctaLabel="Sign in to this portal"
              onCtaClick={() => navigate(`/login?role=${p.role}`)}
            />
          ))}
        </div>
      </section>

      <SiteFooter />
    </div>
  )
}
