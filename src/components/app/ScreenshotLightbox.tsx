import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { app } from '../../data/app'
import { useBodyScrollLock } from '../../lib/hooks'
import { cn } from '../../lib/utils'
import { PhoneFrame } from './PhoneFrame'
import { ScreenshotArt } from './ScreenshotArt'
import { SpryzoLogo } from './Brand'

export function ScreenshotLightbox({
  index,
  onChange,
  onClose,
}: {
  index: number
  onChange: (next: number) => void
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const restoreRef = useRef<HTMLElement | null>(null)
  useBodyScrollLock(true)

  const total = app.screenshots.length
  const shot = app.screenshots[index]

  useEffect(() => {
    restoreRef.current = document.activeElement as HTMLElement | null
    closeRef.current?.focus({ preventScroll: true })
    return () => restoreRef.current?.focus?.({ preventScroll: true })
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        onChange((index + 1) % total)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onChange((index - 1 + total) % total)
      } else if (event.key === 'Tab') {
        const focusables = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        )
        if (!focusables || focusables.length === 0) return
        const list = Array.from(focusables)
        const first = list[0]
        const last = list[list.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [index, total, onChange, onClose])

  const go = (delta: number) => onChange((index + delta + total) % total)

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Spryzo screenshots, image ${index + 1} of ${total}`}
      className="animate-fade-in fixed inset-0 z-[120] flex flex-col bg-ink-950/85 backdrop-blur-md"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="flex shrink-0 items-center justify-between px-4 py-3.5 text-cream sm:px-6">
        <div className="flex items-center gap-2.5">
          <SpryzoLogo white className="h-6" />
          <div className="leading-tight">
            <p className="text-[13px] font-semibold text-cream">{app.name}</p>
            <p className="text-[11px] text-cream/50">Screenshots</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-[12px] tabular-nums text-cream/60">
            {index + 1} / {total}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close screenshots"
            className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-cream transition hover:bg-white/20 active:scale-95"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={2.2} />
          </button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-16">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous screenshot"
          className="absolute left-2 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-cream transition hover:bg-white/20 active:scale-95 sm:left-6 sm:h-12 sm:w-12"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2.2} />
        </button>

        <div
          key={shot.id}
          className="animate-scale-in h-[min(64vh,620px)] max-h-full"
          style={{ aspectRatio: '9 / 20' }}
        >
          <PhoneFrame>
            <ScreenshotArt shot={shot} />
          </PhoneFrame>
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next screenshot"
          className="absolute right-2 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-cream transition hover:bg-white/20 active:scale-95 sm:right-6 sm:h-12 sm:w-12"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2.2} />
        </button>
      </div>

      <div className="shrink-0 px-4 pb-5 pt-4 text-center sm:pb-6">
        <p aria-live="polite" className="text-[13.5px] font-semibold text-cream">
          {shot.title}
        </p>
        <p className="mt-0.5 text-[12px] text-cream/55">{shot.subtitle}</p>

        <div className="mt-4 hidden justify-center gap-2 sm:flex">
          {app.screenshots.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(itemIndex)}
              aria-label={`Show screenshot ${itemIndex + 1}: ${item.title}`}
              aria-current={itemIndex === index}
              className={cn(
                'w-9 overflow-hidden rounded-[7px] ring-1 transition',
                itemIndex === index
                  ? 'opacity-100 ring-cream/80'
                  : 'opacity-45 ring-cream/20 hover:opacity-80',
              )}
            >
              <span className="block aspect-[9/20] w-full">
                <ScreenshotArt shot={item} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body,
  )
}
