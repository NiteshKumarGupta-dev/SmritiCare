'use client'

import { Check, ChevronRight, PhoneCall, Play, Sun } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useApp } from '@/components/app-provider'
import { Badge, BigButton, Card, VoiceBar, useNarrate } from '@/components/kit'
import { GAMES, MOODS, REMINDERS, todayInWords } from '@/lib/data'
import { cn } from '@/lib/utils'

export default function PatientHome() {
  const router = useRouter()
  const { profile, mood, setMood, doneReminders, toggleReminder, speak } = useApp()
  const firstName = profile.name.split(' ')[0]
  const game = GAMES[1]
  const nextReminder = REMINDERS.find((r) => !doneReminders.includes(r.id)) ?? REMINDERS[0]
  const isDone = doneReminders.includes(nextReminder.id)

  const narration = `Good morning ${firstName}. Today is ${todayInWords()}. Your game today is ${game.name}. Your next reminder is ${nextReminder.title} at ${nextReminder.time}.`
  useNarrate(narration)

  return (
    <div className="pb-6">
      {/* Greeting */}
      <header className="weave-bg border-b-2 border-border px-4 pt-6 pb-5">
        <div className="flex items-center gap-4">
          <div className="relative size-24 shrink-0 overflow-hidden rounded-3xl border-2 border-primary shadow-warm">
            <Image
              src={profile.photo}
              alt={`Photograph of ${profile.name}`}
              fill
              className="object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="flex items-center gap-2 text-lg font-bold text-accent">
              <Sun className="size-6" strokeWidth={2.75} />
              Good morning
            </p>
            <h1 className="text-4xl leading-tight">{firstName}</h1>
            <p className="mt-1 text-xl font-semibold text-muted-foreground">{todayInWords()}</p>
          </div>
        </div>
        <div className="mt-4">
          <VoiceBar text={narration} label="Read my day aloud" />
        </div>
      </header>

      <div className="flex flex-col gap-5 px-4 pt-5">
        {/* One clear path forward */}
        <Card className="overflow-hidden p-0">
          <div className="relative h-40 w-full">
            <Image
              src={game.image}
              alt={game.name}
              fill
              className="object-cover"
              sizes="(max-width: 560px) 100vw, 560px"
            />
            <span className="absolute top-3 left-3">
              <Badge tone="accent">Today&apos;s game</Badge>
            </span>
          </div>
          <div className="p-5">
            <h2 className="text-3xl">{game.name}</h2>
            <p className="mt-1 mb-4 text-xl text-muted-foreground">
              {game.tagline} · about {game.minutes} minutes
            </p>
            <BigButton
              size="xl"
              icon={<Play className="size-8 fill-current" strokeWidth={2.5} />}
              onClick={() => router.push(`/games/${game.slug}`)}
            >
              Play today&apos;s game
            </BigButton>
          </div>
        </Card>

        {/* Next reminder */}
        <Card className="p-4">
          <p className="mb-3 text-lg font-bold tracking-[0.14em] text-muted-foreground uppercase">
            Next reminder
          </p>
          <div className="flex items-center gap-4">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border-2 border-border">
              <Image src={nextReminder.photo} alt={nextReminder.title} fill className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-3xl leading-tight font-bold">{nextReminder.time}</p>
              <p className="truncate text-xl">{nextReminder.title}</p>
            </div>
          </div>
          <div className="mt-4">
            <BigButton
              tone={isDone ? 'quiet' : 'accent'}
              icon={<Check className="size-8" strokeWidth={3} />}
              onClick={() => {
                toggleReminder(nextReminder.id)
                if (!isDone) speak('Well done. That is marked as taken.')
              }}
            >
              {isDone ? 'Marked as done' : 'I have taken it'}
            </BigButton>
          </div>
        </Card>

        {/* Call family */}
        <BigButton
          size="xl"
          tone="quiet"
          icon={<PhoneCall className="size-8" strokeWidth={2.5} />}
          onClick={() => router.push('/family')}
          className="border-primary"
        >
          Call family
        </BigButton>

        {/* Mood check-in */}
        <Card className="p-5">
          <h2 className="text-2xl">How are you feeling today?</h2>
          <p className="mt-1 mb-4 text-lg text-muted-foreground">
            Tap one face. There is no wrong answer.
          </p>
          <div className="flex justify-between gap-2">
            {MOODS.map((m) => {
              const active = mood === m.id
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMood(m.id)
                    speak(`Thank you for telling me. You are feeling ${m.label.toLowerCase()}.`)
                  }}
                  aria-pressed={active}
                  className={cn(
                    'hc-outline flex min-h-[6rem] flex-1 flex-col items-center justify-center gap-1 rounded-2xl border-2 transition-colors',
                    active
                      ? 'border-accent bg-accent/18'
                      : 'border-border bg-background hover:bg-secondary',
                  )}
                >
                  <span className="text-4xl leading-none" aria-hidden="true">
                    {m.face}
                  </span>
                  <span className="text-base font-bold">{m.label}</span>
                </button>
              )
            })}
          </div>
          {mood && (
            <p className="mt-4 rounded-xl border-2 border-primary bg-primary/10 px-4 py-3 text-lg font-semibold">
              Saved. Priyanka will see this in her weekly summary.
            </p>
          )}
        </Card>

        <Link
          href="/games"
          className="tap flex items-center justify-between rounded-2xl border-2 border-border bg-card px-5 text-xl font-bold shadow-warm"
        >
          See all five games
          <ChevronRight className="size-7" strokeWidth={2.75} />
        </Link>
      </div>
    </div>
  )
}
