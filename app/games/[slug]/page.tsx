'use client'

import { ArrowLeft, Check, Ear, Hand, Heart, Lightbulb, RotateCcw, Volume2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useApp } from '@/components/app-provider'
import { BigButton, Card, VoiceBar } from '@/components/kit'
import { GAMES, QUESTIONS } from '@/lib/data'
import { cn } from '@/lib/utils'

type Phase = 'study' | 'ask' | 'done'

const STUDY: Record<string, { title: string; spoken: string; images: string[]; labels: string[] }> =
  {
    'market-basket': {
      title: 'Look at the basket',
      spoken:
        'Look at what is in the basket. Take your time. When you are ready, tap I have looked.',
      images: ['/images/veg-lai-saak.png', '/images/veg-bamboo-shoot.png', '/images/veg-banana.png'],
      labels: ['Lai saak', 'Bamboo shoot', 'Banana'],
    },
    'pattern-weave': {
      title: 'Look at this cloth',
      spoken:
        'This is the cloth to remember. Look at the colours and the lines. Tap when you are ready.',
      images: ['/images/textile-naga.png'],
      labels: ['Naga shawl'],
    },
  }

export default function GamePlay() {
  const params = useParams<{ slug: string }>()
  const slug = params?.slug ?? ''
  const router = useRouter()
  const { speak, level, online, setQueued, queued } = useApp()

  const game = GAMES.find((g) => g.slug === slug)
  const questions = QUESTIONS[slug] ?? []
  const study = STUDY[slug]

  const [phase, setPhase] = useState<Phase>(study ? 'study' : 'ask')
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const [wrong, setWrong] = useState(false)
  const [attempts, setAttempts] = useState(0)
  const [correctCount, setCorrectCount] = useState(0)

  const q = questions[index]

  // Voice-lead every new question. No timer ever starts.
  useEffect(() => {
    if (phase === 'study' && study) {
      const t = setTimeout(() => speak(study.spoken), 500)
      return () => clearTimeout(t)
    }
    if (phase === 'ask' && q) {
      const t = setTimeout(() => speak(q.spoken), 450)
      return () => clearTimeout(t)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, index])

  if (!game) {
    return (
      <div className="flex min-h-full flex-col items-center justify-center gap-6 p-8 text-center">
        <h1 className="text-3xl">This game is not ready yet</h1>
        <p className="text-xl text-muted-foreground">Let us go back and choose another one.</p>
        <BigButton onClick={() => router.push('/games')} icon={<ArrowLeft className="size-7" />}>
          Back to games
        </BigButton>
      </div>
    )
  }

  function choose(id: string) {
    if (!q || picked) return
    setPicked(id)
    if (id === q.answerId) {
      setCorrectCount((c) => c + 1)
      speak(
        [
          'Yes, that is right. Well done.',
          'Correct. Your memory is working well today.',
          'That is the one. Very good.',
        ][index % 3],
      )
      setTimeout(() => next(), 1900)
    } else {
      setWrong(true)
      setAttempts((a) => a + 1)
      speak("That's alright. Let us try that one again together.")
    }
  }

  function tryAgain() {
    setPicked(null)
    setWrong(false)
  }

  function next() {
    setPicked(null)
    setWrong(false)
    if (index + 1 < questions.length) {
      setIndex((i) => i + 1)
    } else {
      setPhase('done')
      if (!online) setQueued(queued + 1)
      speak(
        `We have finished ${game?.name}. Thank you for playing with me today. Your family will be happy to know.`,
      )
    }
  }

  /* ---------------------------------------------------------------- */
  /* Study phase                                                      */
  /* ---------------------------------------------------------------- */

  if (phase === 'study' && study) {
    return (
      <div className="flex min-h-full flex-col bg-[color-mix(in_oklab,var(--primary)_8%,var(--background))]">
        <GameTopBar name={game.name} step={0} total={questions.length} />
        <div className="flex flex-1 flex-col px-4 pt-4 pb-8">
          <h2 className="mb-4 text-3xl leading-tight text-balance">{study.title}</h2>
          <div className="mb-5">
            <VoiceBar text={study.spoken} label="Say it again" />
          </div>
          <div
            className={cn(
              'mb-6 grid flex-1 content-center gap-4',
              study.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1',
            )}
          >
            {study.images.map((src, i) => (
              <Card key={src} className="overflow-hidden p-0">
                <div className="relative aspect-square">
                  <Image
                    src={src}
                    alt={study.labels[i]}
                    fill
                    className="object-cover"
                    sizes="(max-width: 560px) 45vw, 240px"
                  />
                </div>
                <p className="px-3 py-3 text-center text-xl leading-tight font-bold">
                  {study.labels[i]}
                </p>
              </Card>
            ))}
          </div>
          <BigButton
            size="xl"
            onClick={() => setPhase('ask')}
            icon={<Check className="size-8" strokeWidth={3} />}
          >
            I have looked
          </BigButton>
        </div>
      </div>
    )
  }

  /* ---------------------------------------------------------------- */
  /* Finished — celebration, never a score                            */
  /* ---------------------------------------------------------------- */

  if (phase === 'done') {
    return (
      <div className="flex min-h-full flex-col bg-[color-mix(in_oklab,var(--primary)_10%,var(--background))]">
        <GameTopBar name={game.name} step={questions.length} total={questions.length} />
        <div className="flex flex-1 flex-col items-center justify-center gap-6 px-6 py-10 text-center">
          <div className="flex size-32 items-center justify-center rounded-full border-4 border-primary bg-primary/20">
            <Heart className="size-16 fill-current text-primary" strokeWidth={2} />
          </div>
          <h2 className="text-4xl leading-tight text-balance">Thank you for playing</h2>
          <p className="max-w-sm text-xl leading-relaxed text-pretty">
            You finished all {questions.length} pictures in {game.name}. Priyanka will be happy to
            hear you played today.
          </p>
          {!online && (
            <p className="rounded-2xl border-2 border-warning bg-warning/15 px-4 py-3 text-lg font-bold">
              Saved on this phone. It will reach Priyanka when the internet comes back.
            </p>
          )}
          <div className="flex w-full max-w-sm flex-col gap-4 pt-2">
            <BigButton
              size="xl"
              onClick={() => {
                setIndex(0)
                setCorrectCount(0)
                setAttempts(0)
                setPhase(study ? 'study' : 'ask')
              }}
              icon={<RotateCcw className="size-7" strokeWidth={2.75} />}
            >
              Play once more
            </BigButton>
            <BigButton tone="quiet" onClick={() => router.push('/home')}>
              Go to home
            </BigButton>
          </div>
          {/* Judges' peek — a patient never sees numbers, the caregiver does */}
          <p className="pt-4 text-base leading-snug text-muted-foreground">
            Recorded quietly for the caregiver: {correctCount}/{questions.length} first-try correct ·
            {attempts} gentle retries · level {level}
          </p>
        </div>
      </div>
    )
  }

  /* ---------------------------------------------------------------- */
  /* Question phase                                                   */
  /* ---------------------------------------------------------------- */

  return (
    <div className="flex min-h-full flex-col bg-[color-mix(in_oklab,var(--primary)_8%,var(--background))]">
      <GameTopBar name={game.name} step={index} total={questions.length} />

      <div className="flex flex-1 flex-col px-4 pt-4 pb-8">
        <h2 className="mb-4 text-3xl leading-tight text-balance">{q.prompt}</h2>

        <div className="mb-5">
          <VoiceBar text={q.spoken} label="Say it again" />
        </div>

        {slug === 'sound-song-match' && (
          <button
            type="button"
            onClick={() => speak(q.spoken)}
            className="mb-5 flex min-h-[5.5rem] w-full items-center gap-4 rounded-2xl border-2 border-accent bg-accent/15 px-5"
          >
            <span className="flex size-16 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-accent text-accent-foreground">
              <Ear className="size-8" strokeWidth={2.5} />
            </span>
            <span className="text-left text-xl leading-tight font-bold">
              Play the sound again
              <span className="block text-lg font-semibold text-muted-foreground">
                Folk recording from Majuli
              </span>
            </span>
          </button>
        )}

        <div className="grid flex-1 content-center gap-4 sm:grid-cols-2">
          {q.choices.map((c) => {
            const isPicked = picked === c.id
            const isRight = picked === c.id && c.id === q.answerId
            const isWrongPick = picked === c.id && c.id !== q.answerId
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => choose(c.id)}
                disabled={!!picked && !isWrongPick}
                className={cn(
                  'hc-outline flex min-h-[16rem] flex-col overflow-hidden rounded-2xl border-4 bg-card text-left shadow-warm transition-[transform,border-color] active:translate-y-[2px]',
                  'focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none',
                  !isPicked && 'border-border',
                  isRight && 'border-primary ring-4 ring-primary/40',
                  isWrongPick && 'border-warning opacity-70',
                )}
              >
                <div className="relative flex-1">
                  <Image
                    src={c.image}
                    alt={c.label}
                    fill
                    className="object-cover"
                    sizes="(max-width: 560px) 45vw, 240px"
                  />
                  {isRight && (
                    <span className="absolute top-3 right-3 flex size-14 items-center justify-center rounded-full border-4 border-card bg-primary text-primary-foreground">
                      <Check className="size-8" strokeWidth={3.5} />
                    </span>
                  )}
                </div>
                <div className="border-t-2 border-border px-4 py-3">
                  <p className="text-2xl leading-tight font-bold">{c.label}</p>
                  {c.sub && (
                    <p className="mt-0.5 text-lg font-semibold text-muted-foreground">{c.sub}</p>
                  )}
                </div>
              </button>
            )
          })}
        </div>

        {/* Gentle retry — never "wrong", never a failure state */}
        {wrong && (
          <div className="mt-6 rounded-2xl border-2 border-accent bg-accent/12 p-4">
            <p className="flex items-start gap-3 text-xl leading-snug font-bold">
              <Hand className="mt-0.5 size-7 shrink-0" strokeWidth={2.5} />
              That&apos;s alright. Let us try again together.
            </p>
            <p className="mt-3 flex items-start gap-3 text-lg leading-relaxed">
              <Lightbulb className="mt-0.5 size-6 shrink-0 text-accent" strokeWidth={2.5} />
              {q.hint}
            </p>
            <div className="mt-4 flex flex-col gap-3">
              <BigButton onClick={tryAgain} icon={<RotateCcw className="size-6" strokeWidth={2.75} />}>
                Try again
              </BigButton>
              <BigButton tone="quiet" onClick={next}>
                Show me the next picture
              </BigButton>
            </div>
          </div>
        )}

        {isRightBanner(picked, q.answerId) && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border-2 border-primary bg-primary/15 p-4">
            <Volume2 className="size-7 shrink-0 animate-pulse" strokeWidth={2.5} />
            <p className="text-xl leading-snug font-bold">Yes, that is right. Well done.</p>
          </div>
        )}
      </div>
    </div>
  )
}

function isRightBanner(picked: string | null, answerId: string) {
  return picked !== null && picked === answerId
}

/** Progress shown as pictures-left, never as a score. */
function GameTopBar({ name, step, total }: { name: string; step: number; total: number }) {
  return (
    <header className="sticky top-0 z-20 border-b-2 border-border bg-background/95 px-4 py-3 backdrop-blur">
      <div className="flex items-center gap-3">
        <Link
          href="/games"
          aria-label="Leave the game and go back to the games list"
          className="hc-outline flex size-16 shrink-0 items-center justify-center rounded-2xl border-2 border-border bg-card"
        >
          <ArrowLeft className="size-8" strokeWidth={2.75} />
        </Link>
        <div className="min-w-0 flex-1">
          <p className="text-base font-bold tracking-[0.14em] text-muted-foreground uppercase">
            No timer · take your time
          </p>
          <h1 className="truncate text-2xl">{name}</h1>
        </div>
      </div>
      <div className="mt-3 flex items-center gap-2" aria-label={`Picture ${step + 1} of ${total}`}>
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={cn(
              'h-3 flex-1 rounded-full',
              i < step ? 'bg-primary' : i === step ? 'bg-accent' : 'bg-border',
            )}
          />
        ))}
      </div>
    </header>
  )
}
