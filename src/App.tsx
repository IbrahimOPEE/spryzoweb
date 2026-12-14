import {
  ArrowRight,
  BadgeCheck,
  CalendarClock,
  Repeat2,
  Shapes,
  Star,
  TrendingUp,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import { LayoutDashboard } from 'lucide-react'
import { ToastProvider } from './components/ui/Toast'
import { InstallProvider } from './lib/install'
import { InstallButton } from './components/app/Install'
import { ScreenshotGallery } from './components/app/ScreenshotGallery'
import { SpryzoLogo } from './components/app/Brand'
import { Reveal, SectionHeading } from './components/ui/Section'
import { app } from './data/app'
import { APP_CONFIG } from './config'
import { formatCompact } from './lib/utils'

/* ------------------------------------------------------------------ */
/*  Top bar — logo only, no navigation                                */
/* ------------------------------------------------------------------ */

function TopBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-5 sm:px-8">
        <a href="#top" aria-label="Spryzo home" className="flex items-center rounded-lg py-1">
          <SpryzoLogo className="h-[29px] sm:h-[32px]" />
        </a>
        <div className="flex items-center gap-3">
          <span className="hidden text-[12px] font-medium text-ink-400 sm:block">
            Free · {app.minAndroid}
          </span>
          <InstallButton
            variant="compact"
            href={APP_CONFIG.riderDownloadUrl}
            hrefLabel="Rider app"
          />
        </div>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-32 h-[440px] bg-[radial-gradient(52%_100%_at_74%_0%,rgba(238,106,71,0.075),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-[1200px] px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_312px] lg:items-start lg:gap-14">
          <div className="animate-fade-up">
            <div className="flex items-start gap-4 sm:gap-6">
              <div className="shrink-0 rounded-[24px] shadow-[0_20px_38px_-20px_rgba(19,23,19,0.55),0_2px_8px_rgba(19,23,19,0.1)] sm:rounded-[30px]">
                <img
                  src="/spryzo-icon.png"
                  alt="Spryzo app icon"
                  width={128}
                  height={128}
                  className="size-[88px] rounded-[24px] sm:size-[116px] sm:rounded-[30px] lg:size-[128px] lg:rounded-[32px]"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h1 className="text-[34px] font-semibold leading-[1.02] tracking-[-0.04em] text-ink-900 sm:text-[44px] lg:text-[50px]">
                  {app.name}
                </h1>

                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 sm:mt-2">
                  <span className="text-[14px] font-medium text-grove-700 sm:text-[15px]">
                    {app.developer}
                  </span>
                  <BadgeCheck
                    className="h-[17px] w-[17px] text-grove-600"
                    strokeWidth={2.2}
                    aria-label="Verified developer"
                  />
                  <span className="hidden h-1 w-1 rounded-full bg-ink-300 sm:block" aria-hidden="true" />
                  <span className="hidden text-[12.5px] text-ink-400 sm:inline">
                    Quick commerce & food subscriptions
                  </span>
                </div>

                <p className="mt-2 font-serif text-[18px] italic leading-snug text-ink-500 sm:mt-2.5 sm:text-[21px]">
                  {app.tagline}
                </p>

                <p className="mt-4 max-w-[560px] text-[14.5px] leading-[1.75] text-ink-600">
                  Everyday deliveries, made convenient, affordable and efficient: groceries in
                  10–20 minutes, plus home-style meal subscriptions you can pause or skip anytime.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4 sm:pl-[140px] lg:pl-[152px]">
              <div className="flex items-center gap-2.5">
                <span className="text-[16px] font-semibold tabular-nums text-ink-900">
                  {app.rating.toFixed(1)}
                </span>
                <span className="flex flex-col gap-0.5">
                  <span className="flex gap-0.5" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        className="h-3.5 w-3.5 text-[#E3A23C]"
                        fill="currentColor"
                        strokeWidth={0}
                      />
                    ))}
                  </span>
                  <span className="text-[11px] font-medium leading-none text-ink-400">
                    {formatCompact(app.reviewCount)} reviews
                  </span>
                </span>
              </div>

              <span className="h-8 w-px bg-line" aria-hidden="true" />

              <div className="flex flex-col gap-0.5">
                <span className="text-[15px] font-semibold leading-none text-ink-900">
                  {app.downloadsLabel}
                </span>
                <span className="text-[11px] font-medium leading-none text-ink-400">Downloads</span>
              </div>

              <span className="h-8 w-px bg-line" aria-hidden="true" />

              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-md bg-ink-100 text-ink-600">
                  <Shapes className="h-3.5 w-3.5" strokeWidth={1.9} />
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="text-[12px] font-medium leading-none text-ink-700">
                    {app.category}
                  </span>
                  <span className="flex items-center gap-1 text-[11px] leading-none text-ink-400">
                    <TrendingUp className="h-3 w-3" strokeWidth={2} /> Groceries in 10–20 mins
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="animate-fade-up" style={{ animationDelay: '120ms' }}>
            <div className="flex items-center gap-2.5 text-[12.5px] font-medium text-ink-500">
              <span className="rounded-full bg-grove-50 px-2.5 py-1 text-[11.5px] font-semibold uppercase tracking-[0.06em] text-grove-700 ring-1 ring-grove-100">
                {app.price}
              </span>
              <span>{app.purchases}</span>
            </div>

            <div className="mt-4">
              <InstallButton href={APP_CONFIG.customerDownloadUrl} hrefLabel="Download customer app" />
            </div>

            <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-ink-500">
              <span className="font-medium text-ink-600">{app.size}</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink-300" />
              <span>Requires {app.minAndroid}</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink-300" />
              <span className="inline-flex items-center gap-1 font-medium text-grove-700">
                <BadgeCheck className="h-3.5 w-3.5" strokeWidth={2.2} />
                Verified
              </span>
            </div>

            <div className="mt-5 flex items-center gap-3 rounded-2xl border border-line bg-surface/80 px-4 py-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-ink-50 text-ink-600">
                <ArrowRight className="h-[17px] w-[17px]" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <p className="text-[12.5px] font-semibold leading-tight text-ink-800">
                  Quick commerce + meal subscriptions
                </p>
                <p className="mt-0.5 text-[11.5px] leading-tight text-ink-500">
                  Shop essentials, manage your plan, reorder favourites — all in one app
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/*  Features                                                           */
/* ------------------------------------------------------------------ */

const featureIcons: Record<string, LucideIcon> = {
  zap: Zap,
  calendar: CalendarClock,
  repeat: Repeat2,
  ops: LayoutDashboard,
}

function Features() {
  return (
    <section id="features" className="scroll-mt-24">
      <Reveal>
        <SectionHeading eyebrow="Why Spryzo" title="One ecosystem for everyday delivery" />
      </Reveal>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {app.features.map((feature, index) => {
          const Icon = featureIcons[feature.icon] ?? Shapes
          return (
          <Reveal key={feature.title} delay={index * 60}>
            <div className="group h-full rounded-2xl border border-line bg-surface p-4 transition duration-300 hover:-translate-y-0.5 hover:border-line-strong hover:shadow-[0_14px_28px_-20px_rgba(19,23,19,0.3)]">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-ink-50 text-ink-700 transition-colors duration-300 group-hover:bg-clay-50 group-hover:text-clay-600">
                <Icon className="h-[17px] w-[17px]" strokeWidth={1.9} />
              </span>
              <h3 className="mt-3 text-[13.5px] font-semibold text-ink-900">{feature.title}</h3>
              <p className="mt-1 text-[12.5px] leading-[1.6] text-ink-500">{feature.body}</p>
            </div>
          </Reveal>
          )
        })}
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ */

function App() {
  return (
    <ToastProvider>
      <InstallProvider>
        <div className="min-h-screen bg-canvas">
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-ink-900 focus:px-4 focus:py-2 focus:text-[13px] focus:font-semibold focus:text-canvas"
          >
            Skip to content
          </a>

          <div id="top" />
          <TopBar />

          <main id="main">
            <div className="animate-fade-in">
              <Hero />

              <div className="border-t border-line">
                <div className="py-9 sm:py-11">
                  <ScreenshotGallery />
                </div>
              </div>

              <div className="mx-auto max-w-[1200px] px-5 pb-16 pt-10 sm:px-8 sm:pb-20 sm:pt-12">
                <Features />
              </div>

            </div>
          </main>
        </div>
      </InstallProvider>
    </ToastProvider>
  )
}

export default App
