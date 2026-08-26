'use client'

import {
  Activity,
  BellRing,
  Brain,
  CloudOff,
  Gamepad2,
  Home,
  LayoutGrid,
  MessageSquareQuote,
  PhoneCall,
  Settings,
  X,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { useApp } from '@/components/app-provider'
import { cn } from '@/lib/utils'

const PATIENT_TABS = [
  { href: '/home', label: 'Home', icon: Home },
  { href: '/games', label: 'Games', icon: Gamepad2 },
  { href: '/reminders', label: 'Reminders', icon: BellRing },
  { href: '/family', label: 'Family', icon: PhoneCall },
]

const CAREGIVER_TABS = [
  { href: '/caregiver', label: 'Overview', icon: Activity },
  { href: '/caregiver/alerts', label: 'Alerts', icon: BellRing },
  { href: '/adaptive', label: 'AI engine', icon: Brain },
  { href: '/settings', label: 'Settings', icon: Settings },
]

const DEMO_SCREENS: { group: string; items: { href: string; label: string }[] }[] = [
  {
    group: 'Getting started',
    items: [
      { href: '/', label: 'Splash + language choice' },
      { href: '/onboarding', label: 'Gentle onboarding (3 steps)' },
    ],
  },
  {
    group: 'Patient mode',
    items: [
      { href: '/home', label: 'Elderly home' },
      { href: '/games', label: 'Cognitive games hub' },
      { href: '/games/market-basket', label: 'In-game: Market Basket' },
      { href: '/games/face-family-recall', label: 'In-game: Face & Family Recall' },
      { href: '/reminders', label: 'Reminders' },
      { href: '/reminders/alert', label: 'Full-screen reminder alert' },
      { href: '/family', label: 'Family connect' },
      { href: '/sync', label: 'Offline + sync' },
      { href: '/settings', label: 'Settings & accessibility' },
    ],
  },
  {
    group: 'Caregiver mode',
    items: [
      { href: '/caregiver/login', label: 'Caregiver login' },
      { href: '/caregiver', label: 'Caregiver dashboard' },
      { href: '/caregiver/alerts', label: 'Alerts feed' },
      { href: '/adaptive', label: 'AI adaptive engine' },
    ],
  },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { caption, online, queued, theme } = useApp()
  const [demoOpen, setDemoOpen] = useState(false)

  const isCaregiver = pathname.startsWith('/caregiver') || pathname === '/adaptive'
  const isFullBleed =
    pathname === '/' || pathname === '/onboarding' || pathname === '/reminders/alert'
  const tabs = isCaregiver ? CAREGIVER_TABS : PATIENT_TABS
  const showTabs = !isFullBleed && pathname !== '/caregiver/login'

  return (
    <div className="min-h-dvh bg-[color-mix(in_oklab,var(--foreground)_8%,var(--background))] py-0 md:py-8">
      <div
        className={cn(
          'relative mx-auto flex min-h-dvh w-full max-w-[560px] flex-col overflow-hidden bg-background md:min-h-[900px] md:rounded-[2.5rem] md:border-2 md:border-border md:shadow-warm-lg',
          theme === 'hc' && 'md:border-4',
        )}
      >
        {/* Offline strip — always honest about connection state */}
        {!online && (
          <Link
            href="/sync"
            className="flex shrink-0 items-center gap-3 border-b-2 border-warning bg-warning/20 px-4 py-3 text-lg font-bold"
          >
            <CloudOff className="size-6 shrink-0" strokeWidth={2.5} />
            <span>
              Working offline
              {queued > 0 ? ` · ${queued} activities saved` : ''}
            </span>
          </Link>
        )}

        <main className="flex-1 overflow-y-auto">{children}</main>

        {/* Spoken-caption bubble: nobody has to rely on hearing alone */}
        {caption && (
          <div className="pointer-events-none absolute inset-x-3 bottom-28 z-40">
            <div className="hc-outline rounded-2xl border-2 border-primary bg-card/97 px-4 py-3 shadow-warm-lg backdrop-blur">
              <p className="mb-1 text-sm font-bold tracking-[0.14em] text-muted-foreground uppercase">
                SmritiCare is saying
              </p>
              <p className="text-lg leading-snug font-semibold">{caption}</p>
            </div>
          </div>
        )}

        {showTabs && (
          <nav
            aria-label={isCaregiver ? 'Caregiver sections' : 'Main sections'}
            className="shrink-0 border-t-2 border-border bg-card"
          >
            <ul className="grid grid-cols-4">
              {tabs.map((t) => {
                const active = pathname === t.href
                const Icon = t.icon
                return (
                  <li key={t.href}>
                    <Link
                      href={t.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-[5rem] flex-col items-center justify-center gap-1 border-t-4 px-1 text-center',
                        active
                          ? 'border-accent bg-primary/10 text-foreground'
                          : 'border-transparent text-muted-foreground',
                      )}
                    >
                      <Icon className="size-7" strokeWidth={active ? 2.75 : 2.25} />
                      <span className="text-base font-bold">{t.label}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}

        {/* Prototype navigator — for the demo, never part of the patient path */}
        <button
          type="button"
          onClick={() => setDemoOpen(true)}
          className="absolute top-2 right-2 z-30 flex items-center gap-1.5 rounded-full border-2 border-border bg-card/85 px-3 py-1.5 text-sm font-bold text-muted-foreground backdrop-blur"
        >
          <LayoutGrid className="size-4" strokeWidth={2.5} />
          Screens
        </button>

        {demoOpen && (
          <div className="absolute inset-0 z-50 flex flex-col bg-background/98 backdrop-blur">
            <div className="flex items-center justify-between border-b-2 border-border px-4 py-3">
              <div>
                <p className="text-sm font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  Prototype navigator
                </p>
                <h2 className="text-2xl">All 15 screens</h2>
              </div>
              <button
                type="button"
                onClick={() => setDemoOpen(false)}
                aria-label="Close navigator"
                className="flex size-14 items-center justify-center rounded-2xl border-2 border-border bg-card"
              >
                <X className="size-7" strokeWidth={2.75} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {DEMO_SCREENS.map((g) => (
                <div key={g.group} className="mb-6">
                  <p className="mb-2 text-lg font-bold text-accent">{g.group}</p>
                  <ul className="flex flex-col gap-2">
                    {g.items.map((i) => (
                      <li key={i.href}>
                        <Link
                          href={i.href}
                          onClick={() => setDemoOpen(false)}
                          className={cn(
                            'flex min-h-[3.75rem] items-center rounded-xl border-2 px-4 text-lg font-semibold',
                            pathname === i.href
                              ? 'border-accent bg-accent/15'
                              : 'border-border bg-card',
                          )}
                        >
                          {i.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p className="flex items-start gap-2 pb-6 text-base text-muted-foreground">
                <MessageSquareQuote className="mt-1 size-5 shrink-0" strokeWidth={2.5} />
                This navigator exists only for the demo. A patient never sees it — their path is
                Home, Games, Reminders, Family.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
