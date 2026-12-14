import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { APP_CONFIG } from '../config'
import { useToast } from '../components/ui/Toast'

export type InstallPhase = 'idle' | 'downloading' | 'installed' | 'open' | 'error'

interface InstallContextValue {
  phase: InstallPhase
  progress: number
  start: () => void
  open: () => void
  reset: () => void
}

const InstallContext = createContext<InstallContextValue | null>(null)

export function useInstall(): InstallContextValue {
  const ctx = useContext(InstallContext)
  if (!ctx) throw new Error('useInstall must be used inside <InstallProvider>')
  return ctx
}

function readInstalled(): boolean {
  try {
    return window.localStorage.getItem(APP_CONFIG.storageKey) === '1'
  } catch {
    return false
  }
}

export function InstallProvider({ children }: { children: ReactNode }) {
  const { toast } = useToast()
  const [phase, setPhase] = useState<InstallPhase>(() => (readInstalled() ? 'open' : 'idle'))
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef<number | null>(null)
  const settleRef = useRef<number | null>(null)

  const clearTimers = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    if (settleRef.current) {
      window.clearTimeout(settleRef.current)
      settleRef.current = null
    }
  }, [])

  useEffect(() => clearTimers, [clearTimers])

  const triggerBrowserDownload = useCallback(() => {
    if (!APP_CONFIG.downloadUrl) return
    const anchor = document.createElement('a')
    anchor.href = APP_CONFIG.downloadUrl
    anchor.download = APP_CONFIG.downloadFileName
    anchor.rel = 'noopener'
    document.body.appendChild(anchor)
    anchor.click()
    anchor.remove()
  }, [])

  const start = useCallback(() => {
    if (phase === 'downloading') return
    if (phase === 'open' || phase === 'installed') {
      toast('Opening Spryzo…', { tone: 'info', description: 'Have a calm and focused day.' })
      return
    }

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setPhase('error')
      toast('Download paused', {
        tone: 'error',
        description: 'You appear to be offline. Reconnect and try again.',
      })
      return
    }

    clearTimers()
    setPhase('downloading')
    setProgress(0)

    const duration = APP_CONFIG.downloadDuration
    const startedAt = Date.now()

    intervalRef.current = window.setInterval(() => {
      const elapsed = Date.now() - startedAt
      const ratio = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - ratio, 3)
      const next = ratio >= 1 ? 100 : Math.min(99, Math.round(eased * 100))
      setProgress(next)

      if (ratio >= 1) {
        if (intervalRef.current) {
          window.clearInterval(intervalRef.current)
          intervalRef.current = null
        }
        try {
          if (!APP_CONFIG.demoMode) triggerBrowserDownload()
          window.localStorage.setItem(APP_CONFIG.storageKey, '1')
          setPhase('installed')
          toast('Spryzo installed', {
            description: '24.6 MB · Added to your device.',
          })
          settleRef.current = window.setTimeout(() => {
            setPhase('open')
            settleRef.current = null
          }, 1900)
        } catch {
          setPhase('error')
          toast('Installation failed', {
            tone: 'error',
            description: 'The download could not be completed. Please try again.',
          })
        }
      }
    }, 80)
  }, [phase, clearTimers, toast, triggerBrowserDownload])

  const open = useCallback(() => {
    toast('Opening Spryzo…', { tone: 'info', description: 'Have a calm and focused day.' })
  }, [toast])

  const reset = useCallback(() => {
    clearTimers()
    try {
      window.localStorage.removeItem(APP_CONFIG.storageKey)
    } catch {
      /* storage may be unavailable */
    }
    setProgress(0)
    setPhase('idle')
    toast('Spryzo removed from this device', { tone: 'info' })
  }, [clearTimers, toast])

  const value = useMemo(
    () => ({ phase, progress, start, open, reset }),
    [phase, progress, start, open, reset],
  )

  return <InstallContext.Provider value={value}>{children}</InstallContext.Provider>
}
