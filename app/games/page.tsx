'use client'

import { Brain, ChevronRight, Play } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { useApp } from '@/components/app-provider'
import { Badge, Card, Screen, VoiceBar, useNarrate } from '@/components/kit'
import { GAMES } from '@/lib/data'

const NARRATION =
  'Here are your five games. Each one takes only a few minutes. Choose whichever you like, or start with Market Basket.'

export default function GamesHub() {
  const { level } = useApp()
  const [loading, setLoading] = useState(true)
  useNarrate(NARRATION)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(t)
  }, [])

  return (
    <Screen title="Your games" eyebrow="Choose one" back="/home">
      <div className="mb-5">
        <VoiceBar text={NARRATION} />
      </div>

      <Link
        href="/adaptive"
        className="mb-5 flex items-center gap-3 rounded-2xl border-2 border-primary/45 bg-primary/10 px-4 py-3"
      >
        <Brain className="size-7 shrink-0" strokeWidth={2.5} />
        <span className="flex-1 text-lg leading-snug font-semibold">
          SmritiCare has set today to level {level} of 5 — gentle enough to enjoy.
        </span>
        <ChevronRight className="size-6 shrink-0" strokeWidth={2.75} />
      </Link>

      {loading ? (
        <ul className="flex flex-col gap-4" aria-label="Loading your games">
          {[0, 1, 2].map((i) => (
            <li key={i}>
              <Card className="flex animate-pulse items-center gap-4 p-4">
                <div className="size-24 shrink-0 rounded-2xl bg-secondary" />
                <div className="flex-1 space-y-3">
                  <div className="h-6 w-3/4 rounded-full bg-secondary" />
                  <div className="h-5 w-1/2 rounded-full bg-secondary" />
                </div>
              </Card>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="flex flex-col gap-4">
          {GAMES.map((g) => (
            <li key={g.slug}>
              <Link href={`/games/${g.slug}`} className="block">
                <Card className="overflow-hidden p-0 transition-transform active:translate-y-[2px]">
                  <div className="flex items-stretch">
                    <div className="relative w-32 shrink-0">
                      <Image
                        src={g.image}
                        alt={g.name}
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                    </div>
                    <div className="min-w-0 flex-1 p-4">
                      <h2 className="text-2xl leading-tight">{g.name}</h2>
                      <p className="mt-1 text-lg leading-snug text-muted-foreground">{g.tagline}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <Badge
                          tone={
                            g.difficulty === 'Gentle'
                              ? 'primary'
                              : g.difficulty === 'Steady'
                                ? 'accent'
                                : 'warning'
                          }
                        >
                          {g.difficulty}
                        </Badge>
                        <span className="text-base font-semibold text-muted-foreground">
                          {g.domain} · {g.minutes} min
                        </span>
                      </div>
                    </div>
                    <div className="flex w-16 shrink-0 items-center justify-center border-l-2 border-border bg-primary/10">
                      <Play className="size-8 fill-current" strokeWidth={2.5} />
                    </div>
                  </div>
                </Card>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </Screen>
  )
}
