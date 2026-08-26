'use client'

import { ArrowLeft, Volume2, VolumeX } from 'lucide-react'
import { useRouter } from 'next/navigation'
import type React from 'react'
import { useEffect } from 'react'
import { useApp } from '@/components/app-provider'
import { cn } from '@/lib/utils'

/* ------------------------------------------------------------------ */
/* Buttons — never smaller than 64px in patient mode                   */
/* ------------------------------------------------------------------ */

type BigButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'primary' | 'accent' | 'quiet' | 'danger'
  size?: 'lg' | 'xl'
  icon?: React.ReactNode
  full?: boolean
}

export function BigButton({
  tone = 'primary',
  size = 'lg',
  icon,
  full = true,
  className,
  children,
  ...rest
}: BigButtonProps) {
  return (
    <button
      {...rest}
      className={cn(
        'inline-flex items-center justify-center gap-3 rounded-2xl border-2 text-center transition-[transform,background-color] duration-150',
        'focus-visible:ring-4 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none',
        'active:translate-y-[2px] disabled:opacity-50 disabled:active:translate-y-0',
        'hc-outline',
        size === 'xl' ? 'min-h-[5.5rem] px-8 text-2xl' : 'min-h-[4rem] px-6 text-xl',
        full && 'w-full',
        tone === 'primary' &&
          'border-primary bg-primary text-primary-foreground shadow-warm hover:brightness-110',
        tone === 'accent' &&
          'border-accent bg-accent text-accent-foreground shadow-warm hover:brightness-110',
        tone === 'quiet' &&
          'border-border bg-card text-card-foreground shadow-warm hover:bg-secondary',
        tone === 'danger' &&
          'border-destructive bg-destructive text-destructive-foreground shadow-warm hover:brightness-110',
        className,
      )}
    >
      {icon}
      <span className="font-bold">{children}</span>
    </button>
  )
}

/* ------------------------------------------------------------------ */
/* Voice — present on every single screen                              */
/* ------------------------------------------------------------------ */

export function VoiceBar({ text, label = 'Listen to this page' }: { text: string; label?: string }) {
  const { speak, stopSpeaking, speaking, voiceEnabled } = useApp()
  return (
    <button
      type="button"
      onClick={() => (speaking ? stopSpeaking() : speak(text))}
      aria-label={speaking ? 'Stop reading this page aloud' : 'Read this page aloud'}
      className={cn(
        'tap hc-outline flex w-full items-center gap-4 rounded-2xl border-2 px-5 py-3 text-left transition-colors',
        'focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none',
        speaking
          ? 'border-accent bg-accent text-accent-foreground'
          : 'border-primary/45 bg-primary/10 text-foreground hover:bg-primary/15',
      )}
    >
      <span
        className={cn(
          'flex size-14 shrink-0 items-center justify-center rounded-full border-2',
          speaking
            ? 'border-accent-foreground/40 bg-accent-foreground/15'
            : 'border-primary/40 bg-primary text-primary-foreground',
        )}
      >
        {voiceEnabled ? (
          <Volume2 className={cn('size-7', speaking && 'animate-pulse')} strokeWidth={2.5} />
        ) : (
          <VolumeX className="size-7" strokeWidth={2.5} />
        )}
      </span>
      <span className="text-xl leading-tight font-bold">
        {speaking ? 'Stop reading' : voiceEnabled ? label : 'Voice is turned off'}
      </span>
    </button>
  )
}

/** Speaks once when a screen mounts — the "voice-narrated" behaviour. */
export function useNarrate(text: string, enabled = true) {
  const { speak } = useApp()
  useEffect(() => {
    if (!enabled) return
    const t = setTimeout(() => speak(text), 450)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, enabled])
}

/* ------------------------------------------------------------------ */
/* Screen scaffold                                                     */
/* ------------------------------------------------------------------ */

export function Screen({
  title,
  eyebrow,
  back,
  right,
  children,
  className,
}: {
  title?: string
  eyebrow?: string
  back?: string | boolean
  right?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  const router = useRouter()
  return (
    <div className={cn('flex min-h-full flex-col', className)}>
      {(title || back) && (
        <header className="sticky top-0 z-20 border-b-2 border-border bg-background/95 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-3">
            {back ? (
              <button
                type="button"
                onClick={() => (typeof back === 'string' ? router.push(back) : router.back())}
                aria-label="Go back"
                className="hc-outline flex size-16 shrink-0 items-center justify-center rounded-2xl border-2 border-border bg-card text-card-foreground focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none"
              >
                <ArrowLeft className="size-8" strokeWidth={2.75} />
              </button>
            ) : null}
            <div className="min-w-0 flex-1">
              {eyebrow && (
                <p className="text-base font-bold tracking-[0.14em] text-muted-foreground uppercase">
                  {eyebrow}
                </p>
              )}
              {title && <h1 className="truncate text-3xl">{title}</h1>}
            </div>
            {right}
          </div>
        </header>
      )}
      <div className="flex-1 px-4 pt-4 pb-10">{children}</div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

export function Card({
  className,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={cn(
        'hc-outline rounded-2xl border-2 border-border bg-card text-card-foreground shadow-warm',
        className,
      )}
    >
      {children}
    </div>
  )
}

export function Badge({
  tone = 'neutral',
  children,
  className,
}: {
  tone?: 'neutral' | 'primary' | 'accent' | 'warning' | 'danger'
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border-2 px-3 py-1 text-base font-bold',
        tone === 'neutral' && 'border-border bg-secondary text-secondary-foreground',
        tone === 'primary' && 'border-primary bg-primary/15 text-foreground',
        tone === 'accent' && 'border-accent bg-accent/15 text-foreground',
        tone === 'warning' && 'border-warning bg-warning/15 text-foreground',
        tone === 'danger' && 'border-destructive bg-destructive/15 text-foreground',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function SectionTitle({
  children,
  hint,
}: {
  children: React.ReactNode
  hint?: string
}) {
  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <h2 className="text-2xl">{children}</h2>
      {hint && <span className="text-lg font-semibold text-muted-foreground">{hint}</span>}
    </div>
  )
}

export function Divider() {
  return <div className="bamboo-rule my-6 h-[3px] w-full rounded-full opacity-70" />
}
