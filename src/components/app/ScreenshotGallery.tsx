import { useState } from 'react'
import { Maximize2 } from 'lucide-react'
import { app } from '../../data/app'
import { PhoneFrame } from './PhoneFrame'
import { ScreenshotArt } from './ScreenshotArt'
import { ScreenshotLightbox } from './ScreenshotLightbox'

export function ScreenshotGallery() {
  const [lightbox, setLightbox] = useState<number | null>(null)

  return (
    <section id="screenshots" className="scroll-mt-36">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">
          Screenshots
        </p>
        <h2 className="mt-1.5 text-[22px] font-semibold tracking-[-0.025em] text-ink-900 sm:text-[24px]">
          Inside the Spryzo app
        </h2>

        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
          {app.screenshots.map((shot, index) => (
            <button
              key={shot.id}
              type="button"
              onClick={() => setLightbox(index)}
              aria-label={`Open screenshot ${index + 1} of ${app.screenshots.length}: ${shot.title}`}
              className="group min-w-0 text-left outline-none"
            >
              <div className="relative rounded-[26px] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-1.5 group-focus-visible:-translate-y-1.5">
                <PhoneFrame>
                  <ScreenshotArt shot={shot} />
                </PhoneFrame>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 grid place-items-center rounded-[26px] bg-ink-950/0 opacity-0 transition duration-300 group-hover:bg-ink-950/20 group-hover:opacity-100 group-focus-visible:bg-ink-950/20 group-focus-visible:opacity-100"
                >
                  <span className="flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-ink-800 shadow-[0_6px_16px_-8px_rgba(19,23,19,0.5)] backdrop-blur-sm">
                    <Maximize2 className="h-3 w-3" strokeWidth={2.4} />
                    Expand
                  </span>
                </span>
              </div>
              <span className="mt-3 block truncate text-[13px] font-semibold text-ink-900">
                {shot.title}
              </span>
              <span className="mt-0.5 hidden text-[12px] leading-snug text-ink-500 sm:block">
                {shot.subtitle}
              </span>
            </button>
          ))}
        </div>
      </div>

      {lightbox !== null ? (
        <ScreenshotLightbox
          index={lightbox}
          onChange={setLightbox}
          onClose={() => setLightbox(null)}
        />
      ) : null}
    </section>
  )
}
