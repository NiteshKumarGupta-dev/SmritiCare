'use client'

import { Contrast, Gauge, Languages, Moon, Sun, Type, Volume2 } from 'lucide-react'
import Link from 'next/link'
import { useApp } from '@/components/app-provider'
import { BigButton, Card, Screen, SectionTitle, VoiceBar, useNarrate } from '@/components/kit'
import { LANGUAGES } from '@/lib/data'
import { cn } from '@/lib/utils'

const NARRATION =
  'Here you can make the words bigger, slow my voice down, or change the colours. Everything you change is shown straight away in the box at the top.'

const THEMES = [
  { id: 'light', label: 'Daytime', icon: Sun, note: 'Cream and green' },
  { id: 'dark', label: 'Night', icon: Moon, note: 'Easy in the dark' },
  { id: 'hc', label: 'Strong contrast', icon: Contrast, note: 'For weak eyesight' },
] as const

export default function SettingsScreen() {
  const {
    theme,
    setTheme,
    textScale,
    setTextScale,
    voiceSpeed,
    setVoiceSpeed,
    voiceEnabled,
    setVoiceEnabled,
    language,
    setLanguage,
    speak,
  } = useApp()
  useNarrate(NARRATION)

  return (
    <Screen title="Settings" eyebrow="Make it comfortable" back="/home">
      <div className="mb-5">
        <VoiceBar text={NARRATION} />
      </div>

      {/* Live preview — always visible above the controls */}
      <Card className="mb-8 border-accent bg-accent/8 p-5">
        <p className="mb-3 text-base font-bold tracking-[0.12em] text-muted-foreground uppercase">
          Live preview
        </p>
        <h2 className="text-3xl leading-tight text-balance">Good morning, Anjali Baideo</h2>
        <p className="mt-2 text-xl leading-relaxed text-pretty">
          Monday, 21st July. Your next medicine is the yellow capsule at 2 o&apos;clock.
        </p>
        <BigButton className="mt-4" onClick={() => speak('This is how my voice sounds now.')}>
          Hear this voice
        </BigButton>
      </Card>

      {/* Text size */}
      <SectionTitle hint={`${textScale}%`}>
        <span className="inline-flex items-center gap-2">
          <Type className="size-6" strokeWidth={2.75} />
          Text size
        </span>
      </SectionTitle>
      <Card className="mb-8 p-5">
        <input
          type="range"
          min={90}
          max={160}
          step={10}
          value={textScale}
          onChange={(e) => setTextScale(Number(e.target.value))}
          aria-label="Text size"
          className="h-12 w-full accent-[var(--primary)]"
        />
        <div className="mt-2 flex justify-between text-lg font-bold text-muted-foreground">
          <span>Smaller</span>
          <span>Bigger</span>
        </div>
      </Card>

      {/* Voice */}
      <SectionTitle hint={`${voiceSpeed.toFixed(2)}×`}>
        <span className="inline-flex items-center gap-2">
          <Gauge className="size-6" strokeWidth={2.75} />
          Voice speed
        </span>
      </SectionTitle>
      <Card className="mb-4 p-5">
        <input
          type="range"
          min={0.6}
          max={1.2}
          step={0.05}
          value={voiceSpeed}
          onChange={(e) => setVoiceSpeed(Number(e.target.value))}
          aria-label="Voice speed"
          className="h-12 w-full accent-[var(--primary)]"
        />
        <div className="mt-2 flex justify-between text-lg font-bold text-muted-foreground">
          <span>Slow</span>
          <span>Quick</span>
        </div>
        <BigButton
          tone="quiet"
          className="mt-4"
          onClick={() => speak('Anjali Baideo, this is how quickly I will speak to you.')}
          icon={<Volume2 className="size-7" strokeWidth={2.75} />}
        >
          Try this speed
        </BigButton>
      </Card>

      <Card className="mb-8 p-0">
        <button
          type="button"
          onClick={() => setVoiceEnabled(!voiceEnabled)}
          aria-pressed={voiceEnabled}
          className="flex min-h-[5.5rem] w-full items-center gap-4 px-5 py-4 text-left"
        >
          <span
            className={cn(
              'flex size-16 shrink-0 items-center justify-center rounded-full border-2',
              voiceEnabled ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-secondary',
            )}
          >
            <Volume2 className="size-8" strokeWidth={2.5} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-2xl leading-tight font-bold">Speak to me</span>
            <span className="block text-lg text-muted-foreground">
              {voiceEnabled ? 'On — I will read each screen' : 'Off — words on screen only'}
            </span>
          </span>
          <span
            className={cn(
              'flex h-10 w-20 shrink-0 items-center rounded-full border-2 px-1',
              voiceEnabled ? 'justify-end border-primary bg-primary/25' : 'justify-start border-border bg-secondary',
            )}
          >
            <span className="size-8 rounded-full bg-foreground" />
          </span>
        </button>
      </Card>

      {/* Theme */}
      <SectionTitle>
        <span className="inline-flex items-center gap-2">
          <Contrast className="size-6" strokeWidth={2.75} />
          Colours
        </span>
      </SectionTitle>
      <ul className="mb-8 flex flex-col gap-3">
        {THEMES.map((t) => {
          const Icon = t.icon
          const active = theme === t.id
          return (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => setTheme(t.id)}
                aria-pressed={active}
                className={cn(
                  'hc-outline flex min-h-[5.5rem] w-full items-center gap-4 rounded-2xl border-2 px-5 text-left',
                  active ? 'border-accent bg-accent/15' : 'border-border bg-card',
                )}
              >
                <Icon className="size-8 shrink-0" strokeWidth={2.5} />
                <span className="min-w-0 flex-1">
                  <span className="block text-2xl leading-tight font-bold">{t.label}</span>
                  <span className="block text-lg text-muted-foreground">{t.note}</span>
                </span>
                {active && (
                  <span className="shrink-0 rounded-full border-2 border-accent px-3 py-1 text-base font-bold">
                    In use
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>

      {/* Language */}
      <SectionTitle>
        <span className="inline-flex items-center gap-2">
          <Languages className="size-6" strokeWidth={2.75} />
          Language
        </span>
      </SectionTitle>
      <div className="mb-8 grid grid-cols-2 gap-3">
        {LANGUAGES.map((l) => (
          <button
            key={l.code}
            type="button"
            onClick={() => {
              setLanguage(l.code)
              speak(l.sample)
            }}
            aria-pressed={language === l.code}
            className={cn(
              'hc-outline flex min-h-[5rem] flex-col justify-center rounded-2xl border-2 px-4 py-3 text-left',
              language === l.code ? 'border-accent bg-accent/15' : 'border-border bg-card',
            )}
          >
            <span className="text-2xl leading-tight font-bold">{l.native}</span>
            <span className="text-lg text-muted-foreground">{l.english}</span>
          </button>
        ))}
      </div>

      <Link href="/caregiver/login" className="block">
        <BigButton tone="quiet">I am the caregiver — open my dashboard</BigButton>
      </Link>
    </Screen>
  )
}
