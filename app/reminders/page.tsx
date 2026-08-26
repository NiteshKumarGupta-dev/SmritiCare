'use client'

import { BellRing, Check, CircleAlert, Droplets, Footprints, Pill, Stethoscope } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useApp } from '@/components/app-provider'
import { Badge, Card, Screen, VoiceBar, useNarrate } from '@/components/kit'
import { REMINDERS } from '@/lib/data'
import { cn } from '@/lib/utils'

const KIND = {
  medicine: { icon: Pill, label: 'Medicine' },
  water: { icon: Droplets, label: 'Water' },
  activity: { icon: Footprints, label: 'Activity' },
  appointment: { icon: Stethoscope, label: 'Doctor' },
} as const

const NARRATION =
  'These are your reminders for today. Two are already done. Your next one is the yellow vitamin capsule at two o clock.'

export default function RemindersScreen() {
  const { doneReminders, toggleReminder, speak } = useApp()
  useNarrate(NARRATION)

  const pending = REMINDERS.filter((r) => !doneReminders.includes(r.id))
  const done = REMINDERS.filter((r) => doneReminders.includes(r.id))

  return (
    <Screen title="Today's reminders" eyebrow="Monday, 21st July" back="/home">
      <div className="mb-5">
        <VoiceBar text={NARRATION} />
      </div>

      <Link
        href="/reminders/alert"
        className="mb-6 flex min-h-[4rem] items-center gap-3 rounded-2xl border-2 border-accent bg-accent/15 px-4 py-3"
      >
        <BellRing className="size-7 shrink-0" strokeWidth={2.5} />
        <span className="text-lg leading-snug font-bold">
          See how a reminder looks when it rings
        </span>
      </Link>

      <h2 className="mb-3 text-2xl">Still to do</h2>
      {pending.length === 0 ? (
        <Card className="mb-8 flex flex-col items-center gap-4 p-8 text-center">
          <span className="flex size-20 items-center justify-center rounded-full border-2 border-primary bg-primary/15">
            <Check className="size-10 text-primary" strokeWidth={3} />
          </span>
          <p className="text-2xl leading-tight">Everything is done for today</p>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Nothing more to remember. Rest well, and Priyanka will call at seven.
          </p>
        </Card>
      ) : (
        <ul className="mb-8 flex flex-col gap-4">
          {pending.map((r) => {
            const K = KIND[r.kind]
            const Icon = K.icon
            return (
              <li key={r.id}>
                <Card className="overflow-hidden p-0">
                  <div className="flex items-stretch">
                    <div className="relative w-28 shrink-0 border-r-2 border-border">
                      <Image src={r.photo} alt={r.title} fill className="object-cover" sizes="112px" />
                    </div>
                    <div className="min-w-0 flex-1 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <Icon className="size-6 shrink-0" strokeWidth={2.5} />
                        <span className="text-base font-bold tracking-[0.1em] text-muted-foreground uppercase">
                          {K.label}
                        </span>
                      </div>
                      <p className="text-3xl leading-none font-extrabold">{r.time}</p>
                      <h3 className="mt-2 text-2xl leading-tight">{r.title}</h3>
                      <p className="mt-1 text-lg leading-snug text-muted-foreground">{r.detail}</p>
                    </div>
                  </div>
                  {r.kind === 'appointment' ? (
                    <div className="border-t-2 border-border bg-secondary px-4 py-4">
                      <p className="text-lg leading-snug font-bold">
                        Priyanka will take you. No action needed today.
                      </p>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        toggleReminder(r.id)
                        speak(`Good. ${r.title} is marked done. Thank you.`)
                      }}
                      className={cn(
                        'flex min-h-[5rem] w-full items-center justify-center gap-3 border-t-2 border-border bg-primary text-primary-foreground',
                        'text-2xl font-bold active:translate-y-[2px]',
                      )}
                    >
                      <Check className="size-8" strokeWidth={3} />
                      Done
                    </button>
                  )}
                </Card>
              </li>
            )
          })}
        </ul>
      )}

      {done.length > 0 && (
        <>
          <h2 className="mb-3 text-2xl">Already done</h2>
          <ul className="flex flex-col gap-3">
            {done.map((r) => (
              <li key={r.id}>
                <Card className="flex items-center gap-4 p-4">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-primary/15">
                    <Check className="size-8 text-primary" strokeWidth={3} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xl leading-tight font-bold">{r.title}</p>
                    <p className="text-lg text-muted-foreground">Taken at {r.time}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleReminder(r.id)}
                    className="min-h-[3.5rem] shrink-0 rounded-xl border-2 border-border px-4 text-lg font-bold text-muted-foreground"
                  >
                    Undo
                  </button>
                </Card>
              </li>
            ))}
          </ul>
        </>
      )}

      <div className="mt-8 flex items-start gap-3 rounded-2xl border-2 border-border bg-secondary p-4">
        <CircleAlert className="mt-0.5 size-6 shrink-0" strokeWidth={2.5} />
        <p className="text-lg leading-relaxed">
          If a medicine is not marked done within an hour, Priyanka in Guwahati is told
          automatically. You never have to phone anyone yourself.
        </p>
      </div>
    </Screen>
  )
}
