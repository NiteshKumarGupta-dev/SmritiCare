'use client'

import { ArrowDown, ArrowRight, ArrowUp, Brain, Minus, Plus, TriangleAlert } from 'lucide-react'
import { useState } from 'react'
import {
  CartesianGrid,
  Line,
  LineChart,
  ReferenceArea,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useApp } from '@/components/app-provider'
import { BigButton, Badge, Card, Screen, SectionTitle } from '@/components/kit'
import { cn } from '@/lib/utils'

/** Eight real sessions the engine reacted to. */
const SESSIONS = [
  { s: 'S1', accuracy: 82, level: 3, note: 'Steady start' },
  { s: 'S2', accuracy: 88, level: 3, note: 'Above 85% twice → level up' },
  { s: 'S3', accuracy: 71, level: 4, note: 'Harder set, still comfortable' },
  { s: 'S4', accuracy: 64, level: 4, note: 'Slower responses' },
  { s: 'S5', accuracy: 38, level: 4, note: 'Below 40% → level down' },
  { s: 'S6', accuracy: 66, level: 3, note: 'Recovered after easing' },
  { s: 'S7', accuracy: 74, level: 3, note: 'Comfort band' },
  { s: 'S8', accuracy: 79, level: 3, note: 'Held at level 3' },
]

const LEVEL_SPEC = [
  { level: 1, items: 2, choices: 2, delay: 'no delay', hint: 'Hint spoken before every question' },
  { level: 2, items: 3, choices: 2, delay: '5 seconds', hint: 'Hint after one attempt' },
  { level: 3, items: 3, choices: 2, delay: '15 seconds', hint: 'Hint after one attempt' },
  { level: 4, items: 4, choices: 3, delay: '30 seconds', hint: 'Hint only if asked' },
  { level: 5, items: 5, choices: 4, delay: '60 seconds', hint: 'No hints unless asked twice' },
]

const SIGNALS = [
  { label: 'First-try accuracy', weight: '40%', value: '68%', note: 'Rolling 3 sessions' },
  { label: 'Response time', weight: '25%', value: '6.4 s', note: 'Up from 4.1 s in May' },
  { label: 'Retry count', weight: '20%', value: '1.3 / set', note: 'Gentle retries used' },
  { label: 'Session completion', weight: '15%', value: '92%', note: 'Rarely walks away' },
]

export default function AdaptiveEngine() {
  const { level, setLevel } = useApp()
  const spec = LEVEL_SPEC[level - 1]

  const [sim, setSim] = useState(74)
  const decision =
    sim >= 85
      ? { dir: 'up' as const, text: 'Two sessions above 85% → raise to level ' + Math.min(5, level + 1) }
      : sim < 40
        ? { dir: 'down' as const, text: 'Below 40% → ease to level ' + Math.max(1, level - 1) }
        : { dir: 'hold' as const, text: 'Inside the 40–85% comfort band → hold at level ' + level }

  return (
    <Screen title="Adaptive engine" eyebrow="How SmritiCare decides" back="/games">
      <Card className="mb-6 border-accent bg-accent/8 p-5">
        <div className="flex items-start gap-3">
          <Brain className="mt-1 size-8 shrink-0" strokeWidth={2.5} />
          <p className="text-xl leading-relaxed text-pretty">
            SmritiCare keeps every session inside a <strong>40–85% success band</strong> — hard
            enough to exercise memory, easy enough that Anjali never feels she failed. Difficulty
            moves one step at a time, never more.
          </p>
        </div>
      </Card>

      {/* Accuracy vs level over 8 sessions */}
      <SectionTitle hint="Last 8 sessions">Accuracy against the comfort band</SectionTitle>
      <Card className="mb-6 p-4">
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={SESSIONS} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
              <ReferenceArea y1={40} y2={85} fill="var(--primary)" fillOpacity={0.14} />
              <XAxis
                dataKey="s"
                stroke="var(--muted-foreground)"
                tick={{ fontSize: 14, fontWeight: 700 }}
              />
              <YAxis
                domain={[0, 100]}
                stroke="var(--muted-foreground)"
                tick={{ fontSize: 14, fontWeight: 700 }}
              />
              <Tooltip
                contentStyle={{
                  background: 'var(--card)',
                  border: '2px solid var(--border)',
                  borderRadius: 12,
                  fontSize: 15,
                  fontWeight: 600,
                  color: 'var(--card-foreground)',
                }}
              />
              <Line
                type="monotone"
                dataKey="accuracy"
                stroke="var(--accent)"
                strokeWidth={4}
                dot={{ r: 5, strokeWidth: 2 }}
                name="Accuracy %"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-2 text-lg leading-relaxed text-muted-foreground">
          The shaded band is the target. Session 5 fell to 38% — the engine eased the difficulty and
          she recovered to 66% the next day without ever being told she did badly.
        </p>
      </Card>

      {/* Session-by-session decisions */}
      <SectionTitle>What the engine did, session by session</SectionTitle>
      <ul className="mb-6 flex flex-col gap-2">
        {SESSIONS.map((s, i) => {
          const prev = SESSIONS[i - 1]
          const moved = prev ? s.level - prev.level : 0
          return (
            <li key={s.s}>
              <Card className="flex items-center gap-3 p-3">
                <span className="w-12 shrink-0 text-lg font-extrabold text-muted-foreground">
                  {s.s}
                </span>
                <span className="w-16 shrink-0 text-2xl leading-none font-extrabold">
                  {s.accuracy}%
                </span>
                <span
                  className={cn(
                    'flex size-10 shrink-0 items-center justify-center rounded-full border-2',
                    moved > 0 && 'border-primary bg-primary/20',
                    moved < 0 && 'border-warning bg-warning/25',
                    moved === 0 && 'border-border bg-secondary',
                  )}
                >
                  {moved > 0 ? (
                    <ArrowUp className="size-5" strokeWidth={3} />
                  ) : moved < 0 ? (
                    <ArrowDown className="size-5" strokeWidth={3} />
                  ) : (
                    <ArrowRight className="size-5" strokeWidth={3} />
                  )}
                </span>
                <span className="min-w-0 flex-1 text-lg leading-snug font-semibold">
                  Level {s.level} · {s.note}
                </span>
              </Card>
            </li>
          )
        })}
      </ul>

      {/* Signals it weighs */}
      <SectionTitle>The four signals it weighs</SectionTitle>
      <ul className="mb-6 grid grid-cols-2 gap-3">
        {SIGNALS.map((s) => (
          <li key={s.label}>
            <Card className="h-full p-4">
              <Badge tone="primary">{s.weight}</Badge>
              <p className="mt-2 text-2xl leading-none font-extrabold">{s.value}</p>
              <p className="mt-1 text-lg leading-tight font-bold">{s.label}</p>
              <p className="mt-1 text-base leading-snug text-muted-foreground">{s.note}</p>
            </Card>
          </li>
        ))}
      </ul>

      {/* Live level explorer */}
      <SectionTitle hint={`Level ${level} of 5`}>What level {level} actually means</SectionTitle>
      <Card className="mb-6 p-5">
        <div className="mb-4 flex items-center gap-3">
          <button
            type="button"
            onClick={() => setLevel(Math.max(1, level - 1))}
            aria-label="Lower the level"
            className="flex size-16 shrink-0 items-center justify-center rounded-2xl border-2 border-border bg-secondary"
          >
            <Minus className="size-8" strokeWidth={3} />
          </button>
          <div className="flex flex-1 items-center gap-1.5">
            {LEVEL_SPEC.map((l) => (
              <span
                key={l.level}
                className={cn(
                  'h-10 flex-1 rounded-lg border-2',
                  l.level <= level ? 'border-accent bg-accent/50' : 'border-border bg-secondary',
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setLevel(Math.min(5, level + 1))}
            aria-label="Raise the level"
            className="flex size-16 shrink-0 items-center justify-center rounded-2xl border-2 border-border bg-secondary"
          >
            <Plus className="size-8" strokeWidth={3} />
          </button>
        </div>
        <dl className="flex flex-col gap-3">
          {[
            ['Items to remember', `${spec.items} items`],
            ['Choices per question', `${spec.choices} pictures`],
            ['Delay before asking', spec.delay],
            ['Hints', spec.hint],
          ].map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-4 border-b-2 border-border pb-2">
              <dt className="text-lg font-semibold text-muted-foreground">{k}</dt>
              <dd className="text-xl font-bold">{v}</dd>
            </div>
          ))}
        </dl>
      </Card>

      {/* Try the rule */}
      <SectionTitle>Try the rule yourself</SectionTitle>
      <Card className="mb-6 p-5">
        <p className="mb-3 text-lg font-semibold">
          If the next session comes back at <strong>{sim}%</strong> accuracy:
        </p>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={sim}
          onChange={(e) => setSim(Number(e.target.value))}
          aria-label="Simulated accuracy"
          className="h-12 w-full accent-[var(--accent)]"
        />
        <div
          className={cn(
            'mt-4 flex items-start gap-3 rounded-2xl border-2 p-4',
            decision.dir === 'up' && 'border-primary bg-primary/12',
            decision.dir === 'down' && 'border-warning bg-warning/15',
            decision.dir === 'hold' && 'border-border bg-secondary',
          )}
        >
          {decision.dir === 'up' ? (
            <ArrowUp className="mt-0.5 size-7 shrink-0" strokeWidth={3} />
          ) : decision.dir === 'down' ? (
            <ArrowDown className="mt-0.5 size-7 shrink-0" strokeWidth={3} />
          ) : (
            <ArrowRight className="mt-0.5 size-7 shrink-0" strokeWidth={3} />
          )}
          <p className="text-xl leading-snug font-bold">{decision.text}</p>
        </div>
      </Card>

      <Card className="mb-6 border-warning bg-warning/12 p-5">
        <div className="flex items-start gap-3">
          <TriangleAlert className="mt-0.5 size-7 shrink-0" strokeWidth={2.5} />
          <div>
            <p className="text-xl leading-snug font-bold">
              Easing difficulty is never hidden from the caregiver
            </p>
            <p className="mt-2 text-lg leading-relaxed">
              Every automatic reduction is written to the caregiver alerts feed. A drop that is not
              recovered within three sessions is escalated as a decline signal to Dr. Rituparna
              Sharma&apos;s report — the patient is never shown any of it.
            </p>
          </div>
        </div>
      </Card>

      <BigButton tone="quiet" onClick={() => history.back()}>
        Back
      </BigButton>
    </Screen>
  )
}
