'use client'

import { ArrowRight, Check, Volume2 } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useApp } from '@/components/app-provider'
import { BigButton } from '@/components/kit'
import { LANGUAGES, type LanguageCode } from '@/lib/data'
import { cn } from '@/lib/utils'

const scriptVar: Record<string, string | undefined> = {
  bengali: 'var(--font-bengali)',
  devanagari: 'var(--font-devanagari)',
  latin: undefined,
}

export default function SplashAndLanguage() {
  const [phase, setPhase] = useState<'splash' | 'language'>('splash')
  const { language, setLanguage, speak } = useApp()
  const router = useRouter()

  if (phase === 'splash') {
    return (
      <div className="relative flex min-h-full flex-col">
        <div className="relative h-[46%] min-h-[300px] w-full shrink-0">
          <Image
            src="/images/hills-dawn.png"
            alt="Morning mist over the tea gardens and hills of Assam"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
        </div>

        <div className="relative -mt-12 flex flex-1 flex-col justify-between px-6 pb-8">
          <div>
            <div className="mb-5 flex size-20 items-center justify-center rounded-3xl border-2 border-primary bg-primary text-primary-foreground shadow-warm-lg">
              <LotusMark />
            </div>
            <h1 className="text-5xl leading-none">SmritiCare</h1>
            <p className="mt-2 text-2xl font-bold text-accent">স্মৃতি · Memory, kept safe</p>
            <p className="mt-5 max-w-[26rem] text-xl leading-relaxed text-muted-foreground">
              A gentle daily companion for memory care — built for families across Assam, Meghalaya,
              Manipur, Mizoram and Nagaland.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <BigButton
              size="xl"
              icon={<ArrowRight className="size-8" strokeWidth={2.75} />}
              onClick={() => {
                setPhase('language')
                speak('Welcome to SmritiCare. Please choose the language you are most comfortable in.')
              }}
            >
              Begin
            </BigButton>
            <BigButton tone="quiet" onClick={() => router.push('/caregiver/login')}>
              I am a family caregiver
            </BigButton>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-full flex-col px-4 pt-8 pb-8">
      <div className="mb-5 px-1">
        <p className="text-base font-bold tracking-[0.16em] text-muted-foreground uppercase">
          Step 1 of 4
        </p>
        <h1 className="mt-1 text-4xl">Choose your language</h1>
        <p className="mt-2 text-xl leading-relaxed text-muted-foreground">
          Tap the speaker to hear each one. You can change this any time.
        </p>
      </div>

      <ul className="grid grid-cols-1 gap-3">
        {LANGUAGES.map((l) => {
          const selected = language === l.code
          return (
            <li key={l.code}>
              <div
                className={cn(
                  'hc-outline flex items-stretch overflow-hidden rounded-2xl border-2 shadow-warm',
                  selected ? 'border-accent bg-accent/12' : 'border-border bg-card',
                )}
              >
                <button
                  type="button"
                  onClick={() => setLanguage(l.code as LanguageCode)}
                  aria-pressed={selected}
                  className="flex min-h-[5.5rem] flex-1 items-center gap-4 px-5 py-3 text-left"
                >
                  <span
                    className={cn(
                      'flex size-9 shrink-0 items-center justify-center rounded-full border-2',
                      selected
                        ? 'border-accent bg-accent text-accent-foreground'
                        : 'border-border bg-background',
                    )}
                  >
                    {selected && <Check className="size-6" strokeWidth={3} />}
                  </span>
                  <span className="min-w-0">
                    <span
                      className="block text-3xl leading-tight font-bold"
                      style={{ fontFamily: scriptVar[l.script] }}
                      lang={l.code}
                    >
                      {l.native}
                    </span>
                    <span className="block text-lg font-semibold text-muted-foreground">
                      {l.english} · {l.region}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => speak(l.sample)}
                  aria-label={`Hear ${l.english}`}
                  className="flex w-[5.5rem] shrink-0 flex-col items-center justify-center gap-0.5 border-l-2 border-border bg-primary/10 text-foreground"
                >
                  <Volume2 className="size-8" strokeWidth={2.5} />
                  <span className="text-sm font-bold">Hear</span>
                </button>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="sticky bottom-0 mt-6 -mx-4 border-t-2 border-border bg-background/95 px-4 pt-4 pb-2 backdrop-blur">
        <BigButton
          size="xl"
          icon={<ArrowRight className="size-8" strokeWidth={2.75} />}
          onClick={() => router.push('/onboarding')}
        >
          Continue in {LANGUAGES.find((l) => l.code === language)?.english}
        </BigButton>
      </div>
    </div>
  )
}

function LotusMark() {
  return (
    <svg viewBox="0 0 48 48" className="size-11" fill="none" aria-hidden="true">
      <path
        d="M24 40c-8 0-14-5-14-11 0-1 .2-2 .5-3 2.5 1 4.8 2.6 6.4 4.6M24 40c8 0 14-5 14-11 0-1-.2-2-.5-3-2.5 1-4.8 2.6-6.4 4.6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M24 40c-4.5-4-7-9.5-7-15S19.5 14 24 8c4.5 6 7 11.5 7 17s-2.5 11-7 15Z"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  )
}
