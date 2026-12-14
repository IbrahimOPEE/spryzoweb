import type { ReactNode } from 'react'
import { useInView } from '../../lib/hooks'
import { cn } from '../../lib/utils'

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={cn('reveal', inView && 'is-in', className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  action,
  className,
}: {
  eyebrow: string
  title: string
  action?: ReactNode
  className?: string
}) {
  return (
    <div className={cn('flex flex-wrap items-end justify-between gap-4', className)}>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-400">{eyebrow}</p>
        <h2 className="mt-1.5 text-[22px] font-semibold tracking-[-0.025em] text-ink-900 sm:text-[24px]">
          {title}
        </h2>
      </div>
      {action}
    </div>
  )
}
