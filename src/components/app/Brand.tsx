import { useId } from 'react'
import { cn } from '../../lib/utils'

/** Spryzo app icon — a hand-built SVG so it stays crisp at any size. */
export function SpryzoMark({ className }: { className?: string }) {
  const rawId = useId()
  const id = rawId.replace(/[^a-zA-Z0-9_-]/g, '')

  return (
    <svg
      viewBox="0 0 128 128"
      className={cn('block', className)}
      role="img"
      aria-label="Spryzo app icon"
    >
      <defs>
        <linearGradient id={`bg-${id}`} x1="18" y1="4" x2="110" y2="126" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2B312A" />
          <stop offset="0.55" stopColor="#171C17" />
          <stop offset="1" stopColor="#0B0E0C" />
        </linearGradient>
        <linearGradient id={`sheen-${id}`} x1="64" y1="0" x2="64" y2="72" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`clay-${id}`} x1="0" y1="38" x2="0" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F78D69" />
          <stop offset="1" stopColor="#E9603D" />
        </linearGradient>
      </defs>

      <rect width="128" height="128" rx="30" fill={`url(#bg-${id})`} />
      <rect width="128" height="128" rx="30" fill={`url(#sheen-${id})`} />
      <rect
        x="0.75"
        y="0.75"
        width="126.5"
        height="126.5"
        rx="29.25"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.12"
        strokeWidth="1.5"
      />

      <g>
        <rect x="34" y="62" width="13" height="34" rx="6.5" fill="#F4EBDC" fillOpacity="0.92" />
        <rect x="55.5" y="34" width="13" height="62" rx="6.5" fill={`url(#clay-${id})`} />
        <rect x="77" y="50" width="13" height="46" rx="6.5" fill="#F4EBDC" fillOpacity="0.72" />
      </g>

      <circle cx="55.5" cy="26" r="3.2" fill={`url(#clay-${id})`} />
    </svg>
  )
}

export function SpryzoLogo({ className, white = false }: { className?: string; white?: boolean }) {
  return (
    <img
      src={white ? '/spryzo-logo-white.png' : '/spryzo-logo.png'}
      alt="Spryzo"
      className={cn('block w-auto select-none', className)}
      draggable={false}
    />
  )
}
