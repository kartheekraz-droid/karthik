import { useState } from 'react'

interface FlipCardProps {
  image: string
  title: string
  blurb: string
  ctaLabel?: string
  onCtaClick?: () => void
}

export default function FlipCard({ image, title, blurb, ctaLabel, onCtaClick }: FlipCardProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="group relative overflow-hidden rounded-card border border-line bg-white text-left shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
      >
        <div className="h-40 w-full overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        <div className="p-5">
          <div className="font-semibold text-ink">{title}</div>
          <p className="mt-1 text-sm text-muted">{blurb}</p>
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-card ring-0 ring-navy/0 transition-all duration-300 group-hover:ring-2 group-hover:ring-navy/30" />
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setOpen(false)}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-card bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={image} alt={title} className="h-56 w-full object-cover" />
            <div className="p-6">
              <div className="font-serif text-xl font-bold text-ink">{title}</div>
              <p className="mt-2 text-sm text-muted">{blurb}</p>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink"
                >
                  Close
                </button>
                {ctaLabel && (
                  <button
                    onClick={() => {
                      setOpen(false)
                      onCtaClick?.()
                    }}
                    className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white"
                  >
                    {ctaLabel}
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
