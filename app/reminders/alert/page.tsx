'use client'

import { BellRing, Check, Clock, PhoneCall, Volume2 } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useApp } from '@/components/app-provider'
import { BigButton } from '@/components/kit'
import { REMINDERS } from '@/lib/data'

const ALERT = REMINDERS.find((r) => r.id === 'r3')!
const SPOKEN =
  'Anjali Baideo, it is two o clock. Time for your yellow vitamin capsule, after lunch. Tap the green button when you have taken it.'

export default function ReminderAlert() {
  const router = useRouter()
  const { speak, toggleReminder } = useApp()
  const [state, setState] = useState<'ringing' | 'taken' | 'snoozed'>('ringing')

  // The alert announces itself the moment it appears.
  useEffect(() => {
    const t = setTimeout(() => speak(SPOKEN), 400)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (state === 'taken') {
    return (
      <div className="flex min-h-full flex-col items-center justify-center gap-6 bg-[color-mix(in_oklab,var(--primary)_18%,var(--background))] px-6 py-12 text-center">
        <div className="flex size-32 items-center justify-center rounded-full border-4 border-primary bg-primary/25">
          <Check className="size-20 text-primary" strokeWidth={3} />
        </div>
        <h1 className="text-4xl leading-tight text-balance">Well done, Anjali Baideo</h1>
        <p className="max-w-sm text-xl leading-relaxed text-pretty">
          Your two o&apos;clock capsule is marked done. Priyanka has been told. Nothing more to do
          until evening tea at 4:30.
        </p>
        <BigButton size="xl" className="max-w-sm" onClick={() => router.push('/home')}>
          Go to home
        </BigButton>
      </div>
    )
  }

  if (state === 'snoozed') {
    return (
      <div className="flex min-h-full flex-col items-center justify-center gap-6 bg-[color-mix(in_oklab,var(--accent)_14%,var(--background))] px-6 py-12 text-center">
        <div className="flex size-32 items-center justify-center rounded-full border-4 border-accent bg-accent/25">
          <Clock className="size-20 text-accent" strokeWidth={2.5} />
        </div>
        <h1 className="text-4xl leading-tight text-balance">I will remind you again</h1>
        <p className="max-w-sm text-xl leading-relaxed text-pretty">
          At 2:15 pm I will ring once more. If it is still not taken by 3 o&apos;clock, Priyanka will
          get a message in Guwahati.
        </p>
        <BigButton size="xl" className="max-w-sm" onClick={() => router.push('/home')}>
          Go to home
        </BigButton>
      </div>
    )
  }

  return (
    <div className="flex min-h-full flex-col bg-[color-mix(in_oklab,var(--accent)_16%,var(--background))]">
      {/* Ringing banner */}
      <div className="flex items-center gap-3 border-b-4 border-accent bg-accent px-5 py-4 text-accent-foreground">
        <BellRing className="size-8 shrink-0 animate-bounce" strokeWidth={2.75} />
        <p className="text-2xl leading-none font-extrabold">It is time · 2:00 pm</p>
      </div>

      <div className="flex flex-1 flex-col justify-center px-5 py-8">
        <div className="mx-auto mb-6 w-full max-w-sm overflow-hidden rounded-3xl border-4 border-border bg-card shadow-warm-lg">
          <div className="relative aspect-4/3">
            <Image
              src={ALERT.photo}
              alt="One yellow vitamin B12 capsule"
              fill
              className="object-cover"
              sizes="(max-width: 560px) 90vw, 400px"
              priority
            />
          </div>
          <div className="px-5 py-5 text-center">
            <p className="text-5xl leading-none font-extrabold">2:00 pm</p>
            <h1 className="mt-3 text-3xl leading-tight text-balance">{ALERT.title}</h1>
            <p className="mt-2 text-xl leading-snug text-muted-foreground">{ALERT.detail}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => speak(SPOKEN)}
          className="mx-auto mb-6 flex w-full max-w-sm min-h-[4.5rem] items-center justify-center gap-3 rounded-2xl border-2 border-primary bg-primary/15 px-5 text-xl font-bold"
        >
          <Volume2 className="size-7" strokeWidth={2.5} />
          Say it again
        </button>

        <div className="mx-auto flex w-full max-w-sm flex-col gap-4">
          <BigButton
            size="xl"
            onClick={() => {
              toggleReminder('r3')
              setState('taken')
              speak('Good. That is marked done. Thank you, Anjali Baideo.')
            }}
            icon={<Check className="size-9" strokeWidth={3} />}
          >
            I have taken it
          </BigButton>
          <BigButton
            tone="quiet"
            onClick={() => {
              setState('snoozed')
              speak('That is fine. I will remind you again in fifteen minutes.')
            }}
            icon={<Clock className="size-7" strokeWidth={2.75} />}
          >
            Remind me in 15 minutes
          </BigButton>
          <BigButton
            tone="quiet"
            onClick={() => router.push('/family')}
            icon={<PhoneCall className="size-7" strokeWidth={2.75} />}
          >
            Call Priyanka to ask
          </BigButton>
        </div>
      </div>
    </div>
  )
}
