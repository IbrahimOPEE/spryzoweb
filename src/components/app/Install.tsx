import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Download,
  Heart,
  Loader2,
  RotateCcw,
  Share2,
  ShieldCheck,
  Smartphone,
  Tablet,
  Laptop,
} from 'lucide-react'
import { cn } from '../../lib/utils'
import { useInstall } from '../../lib/install'
import { useToast } from '../ui/Toast'
import { Tooltip } from '../ui/Tooltip'
import { APP_CONFIG } from '../../config'
import { app } from '../../data/app'

export function InstallButton({
  variant = 'hero',
  className,
  href,
  hrefLabel,
}: {
  variant?: 'hero' | 'compact'
  className?: string
  /** When set, renders a real download link instead of the simulated install flow. */
  href?: string
  hrefLabel?: string
}) {
  const { phase, progress, start, open } = useInstall()

  if (href) {
    return (
      <a
        href={href}
        aria-label={hrefLabel ?? 'Download Spryzo app'}
        className={cn(
          'install-sheen group relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold tracking-[-0.01em] text-white',
          'bg-grove-600 shadow-[0_10px_24px_-12px_rgba(5,108,74,0.85)]',
          'transition-[background-color,transform,box-shadow] duration-200',
          'hover:bg-grove-700 hover:shadow-[0_14px_28px_-12px_rgba(5,108,74,0.8)]',
          'active:scale-[0.985] active:shadow-[0_6px_14px_-8px_rgba(5,108,74,0.8)]',
          variant === 'hero' ? 'h-14 w-full text-[15px]' : 'h-9 gap-1.5 px-4 text-[12.5px]',
          className,
        )}
      >
        <span className="relative flex items-center justify-center gap-2">
          <Download
            className={cn(variant === 'hero' ? 'h-[18px] w-[18px]' : 'h-3.5 w-3.5')}
            strokeWidth={2.4}
          />
          <span>{hrefLabel ?? 'Download'}</span>
        </span>
      </a>
    )
  }

  const onClick = () => {
    if (phase === 'downloading') return
    if (phase === 'installed' || phase === 'open') {
      open()
      return
    }
    start()
  }

  const label =
    phase === 'downloading'
      ? 'Downloading'
      : phase === 'installed'
        ? 'Installed'
        : phase === 'open'
          ? 'Open'
          : phase === 'error'
            ? 'Retry'
            : 'Install'

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={phase === 'downloading'}
      aria-label={
        phase === 'downloading'
          ? `Downloading Spryzo, ${progress} percent`
          : phase === 'installed'
            ? 'Spryzo installed'
            : phase === 'open'
              ? 'Open Spryzo'
              : phase === 'error'
                ? 'Retry download'
                : 'Install Spryzo'
      }
      className={cn(
        'install-sheen group relative inline-flex items-center justify-center overflow-hidden rounded-full font-semibold tracking-[-0.01em] text-white',
        'bg-grove-600 shadow-[0_10px_24px_-12px_rgba(5,108,74,0.85)]',
        'transition-[background-color,transform,box-shadow] duration-200',
        'hover:bg-grove-700 hover:shadow-[0_14px_28px_-12px_rgba(5,108,74,0.8)]',
        'active:scale-[0.985] active:shadow-[0_6px_14px_-8px_rgba(5,108,74,0.8)]',
        'disabled:active:scale-100',
        phase === 'installed' && 'bg-grove-700',
        phase === 'error' && 'bg-clay-600 shadow-[0_10px_24px_-12px_rgba(189,72,41,0.7)] hover:bg-clay-700',
        variant === 'hero' ? 'h-14 w-full text-[15px]' : 'h-9 gap-1.5 px-4 text-[12.5px]',
        className,
      )}
    >
      {phase === 'downloading' ? (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 bg-white/18 transition-[width] duration-150 ease-linear"
          style={{ width: `${progress}%` }}
        />
      ) : null}

      <span
        className={cn(
          'relative flex items-center justify-center gap-2',
          variant === 'compact' && 'gap-1.5',
        )}
      >
        {phase === 'downloading' ? (
          <Loader2
            className={cn('animate-spin', variant === 'hero' ? 'h-[18px] w-[18px]' : 'h-3.5 w-3.5')}
            strokeWidth={2.4}
          />
        ) : phase === 'installed' ? (
          <Check
            className={cn(variant === 'hero' ? 'h-[19px] w-[19px]' : 'h-3.5 w-3.5')}
            strokeWidth={2.8}
          />
        ) : phase === 'open' ? (
          <ArrowUpRight
            className={cn(variant === 'hero' ? 'h-[19px] w-[19px]' : 'h-3.5 w-3.5')}
            strokeWidth={2.4}
          />
        ) : phase === 'error' ? (
          <RotateCcw
            className={cn(variant === 'hero' ? 'h-[18px] w-[18px]' : 'h-3.5 w-3.5')}
            strokeWidth={2.4}
          />
        ) : (
          <Download
            className={cn(variant === 'hero' ? 'h-[18px] w-[18px]' : 'h-3.5 w-3.5')}
            strokeWidth={2.4}
          />
        )}
        <span>{label}</span>
        {phase === 'downloading' ? (
          <span className="min-w-[2.6ch] text-right tabular-nums text-white/85">{progress}%</span>
        ) : null}
      </span>

      <span aria-live="polite" className="sr-only">
        {phase === 'downloading'
          ? `Download ${progress} percent complete`
          : phase === 'installed'
            ? 'Spryzo has been installed'
            : phase === 'open'
              ? 'Spryzo is installed'
              : phase === 'error'
                ? 'Download failed. Select retry.'
                : ''}
      </span>
    </button>
  )
}

export function InstallPanel() {
  const { toast } = useToast()
  const [wishlisted, setWishlisted] = useState(false)

  useEffect(() => {
    try {
      setWishlisted(window.localStorage.getItem(APP_CONFIG.wishlistKey) === '1')
    } catch {
      /* ignore */
    }
  }, [])

  const toggleWishlist = () => {
    const next = !wishlisted
    setWishlisted(next)
    try {
      window.localStorage.setItem(APP_CONFIG.wishlistKey, next ? '1' : '0')
    } catch {
      /* ignore */
    }
    toast(next ? 'Added to your wishlist' : 'Removed from your wishlist', {
      tone: 'info',
      description: next ? "We'll let you know when it goes on sale." : undefined,
    })
  }

  const share = async () => {
    const url = window.location.href
    const payload = {
      title: 'Spryzo — Spryzo',
      text: 'A calmer way to plan your day.',
      url,
    }
    try {
      if (typeof navigator.share === 'function') {
        await navigator.share(payload)
        toast('Thanks for sharing Spryzo')
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
        toast('Link copied to clipboard', { tone: 'info' })
      } else {
        throw new Error('Clipboard unavailable')
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return
      toast('Could not share this app', {
        tone: 'error',
        description: 'Copy the address from your browser bar instead.',
      })
    }
  }

  return (
    <div className="lg:pt-1">
      <div className="flex items-center gap-2.5 text-[12.5px] font-medium text-ink-500">
        <span className="rounded-full bg-grove-50 px-2.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-grove-700 ring-1 ring-grove-100">
          {app.price}
        </span>
        <span>{app.purchases}</span>
      </div>

      <div className="mt-4 flex items-stretch gap-2.5">
        <InstallButton />
        <Tooltip label="Share app">
          <button
            type="button"
            onClick={share}
            aria-label="Share Spryzo"
            className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line bg-surface text-ink-600 shadow-[0_1px_2px_rgba(19,23,19,0.04)] transition hover:-translate-y-0.5 hover:border-line-strong hover:text-ink-900 hover:shadow-[0_8px_18px_-10px_rgba(19,23,19,0.3)] active:translate-y-0 active:scale-95"
          >
            <Share2 className="h-[19px] w-[19px]" strokeWidth={2} />
          </button>
        </Tooltip>
        <Tooltip label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}>
          <button
            type="button"
            onClick={toggleWishlist}
            aria-label={wishlisted ? 'Remove Spryzo from wishlist' : 'Add Spryzo to wishlist'}
            aria-pressed={wishlisted}
            className={cn(
              'grid h-14 w-14 shrink-0 place-items-center rounded-full border shadow-[0_1px_2px_rgba(19,23,19,0.04)] transition',
              'hover:-translate-y-0.5 hover:shadow-[0_8px_18px_-10px_rgba(19,23,19,0.3)] active:translate-y-0 active:scale-95',
              wishlisted
                ? 'border-clay-200 bg-clay-50 text-clay-600'
                : 'border-line bg-surface text-ink-600 hover:border-line-strong hover:text-ink-900',
            )}
          >
            <Heart
              className="h-[19px] w-[19px]"
              strokeWidth={2}
              fill={wishlisted ? 'currentColor' : 'none'}
            />
          </button>
        </Tooltip>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-ink-500">
        <span className="font-medium text-ink-600">{app.size}</span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink-300" />
        <span>Requires {app.minAndroid}</span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink-300" />
        <span className="inline-flex items-center gap-1 font-medium text-grove-700">
          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.2} />
          Verified
        </span>
      </div>

      <div className="mt-5 flex items-center gap-3 rounded-2xl border border-line bg-surface/80 px-4 py-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink-50 text-ink-600">
          <Smartphone className="h-[17px] w-[17px]" strokeWidth={1.9} />
        </span>
        <div className="min-w-0">
          <p className="text-[12.5px] font-semibold leading-tight text-ink-800">
            Works on your Pixel 8
          </p>
          <p className="mt-0.5 text-[11.5px] leading-tight text-ink-500">
            Also on tablet and Chromebook
          </p>
        </div>
        <div className="ml-auto flex items-center gap-2 text-ink-400">
          <Tooltip label="Phone">
            <Smartphone className="h-3.5 w-3.5" aria-label="Phone" />
          </Tooltip>
          <Tooltip label="Tablet">
            <Tablet className="h-3.5 w-3.5" aria-label="Tablet" />
          </Tooltip>
          <Tooltip label="Chromebook">
            <Laptop className="h-3.5 w-3.5" aria-label="Chromebook" />
          </Tooltip>
        </div>
      </div>
    </div>
  )
}
