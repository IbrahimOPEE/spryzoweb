import type { ReactNode } from 'react'

/** Phone bezel for real screenshots. No notch overlay — it would cover the app UI. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div
      className="relative aspect-[9/20] w-full bg-ink-950 p-[3%] shadow-[0_28px_50px_-28px_rgba(19,23,19,0.55),0_2px_6px_rgba(19,23,19,0.12)] ring-1 ring-ink-950/20"
      style={{ borderRadius: '13% / 6.5%' }}
    >
      <div
        className="relative h-full w-full overflow-hidden bg-white"
        style={{ borderRadius: '11% / 5.5%' }}
      >
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/10"
        />
      </div>
    </div>
  )
}
