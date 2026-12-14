import { ArrowUp, Globe } from 'lucide-react'
import { app } from '../../data/app'
import { useToast } from '../ui/Toast'
import { SpryzoLogo } from '../app/Brand'

const columns = [
  {
    title: 'Store',
    items: ['Apps', 'Games', 'Categories', 'Editors’ choice'],
  },
  {
    title: 'Developers',
    items: ['Publish on Spryzo', 'Developer console', 'Design guidelines'],
  },
  {
    title: 'Support',
    items: ['Help centre', 'Contact us', 'Privacy', 'Terms'],
  },
]

export function Footer() {
  const { toast } = useToast()

  const openPlaceholder = (label: string) => {
    toast(`Opening ${label}`, {
      tone: 'info',
      description: 'This page is not part of the demo storefront.',
    })
  }

  return (
    <footer className="border-t border-line bg-canvas">
      <div className="mx-auto max-w-[1200px] px-5 pb-8 pt-12 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <SpryzoLogo className="h-[27px]" />
            <p className="mt-3 max-w-[240px] text-[12px] leading-[1.7] text-ink-500">
              Quick commerce and home-style food subscriptions — everyday deliveries made
              convenient, affordable and efficient.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <Globe className="h-3.5 w-3.5 text-ink-400" strokeWidth={2} />
              <label htmlFor="footer-language" className="sr-only">
                Change language
              </label>
              <select
                id="footer-language"
                defaultValue="en"
                onChange={(event) => {
                  const language = event.target.options[event.target.selectedIndex]?.text ?? 'English'
                  toast(`Language set to ${language}`, { tone: 'info' })
                }}
                className="rounded-md border border-line bg-surface px-2 py-1 text-[11.5px] font-medium text-ink-600 outline-none transition hover:border-line-strong"
              >
                <option value="en">English (UK)</option>
                <option value="da">Dansk</option>
                <option value="de">Deutsch</option>
                <option value="ja">日本語</option>
              </select>
            </div>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-ink-400">
                {column.title}
              </h3>
              <ul className="mt-3 space-y-2">
                {column.items.map((item) => (
                  <li key={item}>
                    <button
                      type="button"
                      onClick={() => openPlaceholder(item)}
                      className="text-left text-[12px] text-ink-600 transition hover:text-ink-900"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-ink-400">
            © 2026 Spryzo (Sprynt). Quick commerce, food subscriptions & delivery operations in one ecosystem.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-ink-400">
              {app.developer} · Copenhagen
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-1 text-[11px] font-semibold text-ink-600 transition hover:text-ink-900"
            >
              Back to top
              <ArrowUp className="h-3 w-3" strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
