'use client'

import { Check, CloudOff, CloudUpload, RefreshCw, Wifi, WifiOff } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useApp } from '@/components/app-provider'
import { BigButton, Card, Screen, VoiceBar } from '@/components/kit'
import { OFFLINE_QUEUE } from '@/lib/data'
import { cn } from '@/lib/utils'

export default function SyncScreen() {
  const { online, setOnline, queued, setQueued, speak } = useApp()
  const [syncing, setSyncing] = useState(false)
  const [uploaded, setUploaded] = useState(0)
  const [failed, setFailed] = useState(false)
  const total = OFFLINE_QUEUE.length

  // On first visit put the prototype into the honest offline state.
  useEffect(() => {
    if (queued === 0) setQueued(total)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!syncing) return
    if (uploaded >= total) {
      setSyncing(false)
      setQueued(0)
      speak('All twelve activities have reached Priyanka in Guwahati. Nothing is waiting now.')
      return
    }
    const t = setTimeout(() => setUploaded((u) => u + 1), 340)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [syncing, uploaded])

  const narration = online
    ? 'The internet is back. Twelve activities are ready to send to Priyanka.'
    : `Working offline. ${total} activities are safely saved on this phone. Nothing has been lost.`

  const doneSyncing = uploaded >= total && !syncing
  const pct = Math.round((uploaded / total) * 100)

  return (
    <Screen title="Saved on this phone" eyebrow="Offline and sync" back="/home">
      <div className="mb-5">
        <VoiceBar text={narration} />
      </div>

      {/* Big honest status card */}
      <Card
        className={cn(
          'mb-6 p-5',
          online
            ? 'border-primary bg-primary/10'
            : 'border-warning bg-warning/15',
        )}
      >
        <div className="flex items-center gap-4">
          <span
            className={cn(
              'flex size-20 shrink-0 items-center justify-center rounded-full border-2',
              online ? 'border-primary bg-primary/20' : 'border-warning bg-warning/25',
            )}
          >
            {online ? (
              <Wifi className="size-10" strokeWidth={2.5} />
            ) : (
              <CloudOff className="size-10" strokeWidth={2.5} />
            )}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-base font-bold tracking-[0.12em] text-muted-foreground uppercase">
              {online ? 'Connected' : 'No internet'}
            </p>
            <h2 className="text-3xl leading-tight text-balance">
              {doneSyncing
                ? 'Everything is sent'
                : online
                  ? 'Ready to send 12 activities'
                  : 'Working offline, 12 activities saved'}
            </h2>
          </div>
        </div>
        <p className="mt-4 text-xl leading-relaxed text-pretty">
          {doneSyncing
            ? 'Priyanka in Guwahati can now see today’s games, medicines and mood.'
            : online
              ? 'Tap the button below and everything from today will reach Priyanka.'
              : 'Games, medicines and mood check-ins are stored on this phone. They will be sent by themselves when the internet returns — you do not need to do anything.'}
        </p>
      </Card>

      {/* Progress */}
      {(syncing || doneSyncing) && (
        <div className="mb-6">
          <div className="mb-2 flex items-baseline justify-between">
            <p className="text-xl font-bold">
              {doneSyncing ? 'All 12 sent' : `Sending ${uploaded} of ${total}`}
            </p>
            <p className="text-xl font-bold text-muted-foreground">{pct}%</p>
          </div>
          <div className="h-6 w-full overflow-hidden rounded-full border-2 border-border bg-secondary">
            <div
              className="h-full rounded-full bg-primary transition-[width] duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      )}

      {failed && (
        <Card className="mb-6 border-destructive bg-destructive/12 p-5">
          <p className="text-2xl leading-tight">The sending stopped halfway</p>
          <p className="mt-2 text-lg leading-relaxed">
            The Jorhat network dropped after 7 of 12. Nothing was lost — the rest is still saved on
            this phone. We will try again on our own in a few minutes.
          </p>
          <BigButton
            className="mt-4"
            onClick={() => {
              setFailed(false)
              setSyncing(true)
            }}
            icon={<RefreshCw className="size-7" strokeWidth={2.75} />}
          >
            Try sending again
          </BigButton>
        </Card>
      )}

      {/* Actions — max two visible */}
      <div className="mb-8 flex flex-col gap-4">
        {online && !doneSyncing && (
          <BigButton
            size="xl"
            disabled={syncing}
            onClick={() => {
              setUploaded(0)
              setFailed(false)
              setSyncing(true)
              speak('Sending everything to Priyanka now.')
            }}
            icon={
              syncing ? (
                <RefreshCw className="size-8 animate-spin" strokeWidth={2.75} />
              ) : (
                <CloudUpload className="size-8" strokeWidth={2.75} />
              )
            }
          >
            {syncing ? 'Sending…' : 'Send everything now'}
          </BigButton>
        )}
        <BigButton
          tone="quiet"
          onClick={() => {
            setOnline(!online)
            if (online) {
              setQueued(total)
              setUploaded(0)
            }
          }}
          icon={
            online ? (
              <WifiOff className="size-7" strokeWidth={2.75} />
            ) : (
              <Wifi className="size-7" strokeWidth={2.75} />
            )
          }
        >
          {online ? 'Demo: go offline' : 'Demo: internet is back'}
        </BigButton>
      </div>

      <h2 className="mb-3 text-2xl">What is waiting</h2>
      <ul className="flex flex-col gap-3">
        {OFFLINE_QUEUE.map((q, i) => {
          const sent = i < uploaded
          return (
            <li key={q.id}>
              <Card className={cn('flex items-center gap-4 p-4', sent && 'border-primary/60')}>
                <span
                  className={cn(
                    'flex size-14 shrink-0 items-center justify-center rounded-full border-2',
                    sent ? 'border-primary bg-primary/20' : 'border-border bg-secondary',
                  )}
                >
                  {sent ? (
                    <Check className="size-7 text-primary" strokeWidth={3} />
                  ) : (
                    <CloudOff className="size-6 text-muted-foreground" strokeWidth={2.5} />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xl leading-tight font-bold">{q.label}</p>
                  <p className="text-lg text-muted-foreground">{q.detail}</p>
                </div>
                <span className="shrink-0 text-lg font-semibold text-muted-foreground">
                  {sent ? 'Sent' : q.size}
                </span>
              </Card>
            </li>
          )
        })}
      </ul>
    </Screen>
  )
}
