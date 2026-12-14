import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { AlertTriangle, Check, Info, X } from 'lucide-react'
import { cn } from '../../lib/utils'

type Tone = 'success' | 'info' | 'error'

interface ToastItem {
  id: number
  message: string
  description?: string
  tone: Tone
}

interface ToastOptions {
  tone?: Tone
  description?: string
}

interface ToastContextValue {
  toast: (message: string, options?: ToastOptions) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside <ToastProvider>')
  return ctx
}

const toneStyles: Record<Tone, { icon: ReactNode; className: string }> = {
  success: {
    icon: <Check className="h-4 w-4" strokeWidth={2.5} />,
    className: 'bg-grove-50 text-grove-700 ring-grove-100',
  },
  info: {
    icon: <Info className="h-4 w-4" strokeWidth={2.2} />,
    className: 'bg-ink-50 text-ink-700 ring-ink-200',
  },
  error: {
    icon: <AlertTriangle className="h-4 w-4" strokeWidth={2.2} />,
    className: 'bg-clay-50 text-clay-700 ring-clay-200',
  },
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const idRef = useRef(0)
  const timers = useRef<number[]>([])

  const remove = useCallback((id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const toast = useCallback(
    (message: string, options?: ToastOptions) => {
      const id = ++idRef.current
      setItems((prev) => [
        ...prev.slice(-2),
        {
          id,
          message,
          description: options?.description,
          tone: options?.tone ?? 'success',
        },
      ])
      const timer = window.setTimeout(() => remove(id), 4400)
      timers.current.push(timer)
    },
    [remove],
  )

  const value = useMemo(() => ({ toast }), [toast])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="false"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[130] flex flex-col items-center gap-2 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
      >
        {items.map((item) => {
          const tone = toneStyles[item.tone]
          return (
            <div
              key={item.id}
              role="status"
              className="animate-toast-in pointer-events-auto flex w-full max-w-[400px] items-start gap-3 rounded-2xl border border-line bg-surface p-3.5 pr-2.5 shadow-[0_18px_40px_-18px_rgba(19,23,19,0.35)]"
            >
              <span
                className={cn(
                  'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full ring-1',
                  tone.className,
                )}
              >
                {tone.icon}
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <p className="text-[13.5px] font-semibold leading-5 text-ink-900">{item.message}</p>
                {item.description ? (
                  <p className="mt-0.5 text-[12.5px] leading-5 text-ink-500">{item.description}</p>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => remove(item.id)}
                aria-label="Dismiss notification"
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-ink-400 transition hover:bg-ink-50 hover:text-ink-700"
              >
                <X className="h-3.5 w-3.5" strokeWidth={2.2} />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}
