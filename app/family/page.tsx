'use client'

import { PhoneCall, PhoneOff, Video, WifiOff } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import { useApp } from '@/components/app-provider'
import { BigButton, Card, Screen, VoiceBar, useNarrate } from '@/components/kit'
import { CONTACTS, type Contact } from '@/lib/data'
import { cn } from '@/lib/utils'

const NARRATION =
  'These are the people you can call. Tap the big picture of the person you want to talk to. Priyanka is at the top.'

type CallState = { contact: Contact; mode: 'voice' | 'video'; stage: 'ringing' | 'connected' }

export default function FamilyConnect() {
  const { speak, online } = useApp()
  const [call, setCall] = useState<CallState | null>(null)
  useNarrate(NARRATION)

  function start(contact: Contact, mode: 'voice' | 'video') {
    if (!online) {
      speak(
        `There is no internet just now. I will use the normal phone line to call ${contact.name}.`,
      )
    } else {
      speak(`Calling ${contact.name} in ${contact.city}. Please wait.`)
    }
    setCall({ contact, mode, stage: 'ringing' })
    setTimeout(
      () => setCall((c) => (c ? { ...c, stage: 'connected' } : c)),
      2200,
    )
  }

  /* Ringing / connected overlay */
  if (call) {
    const { contact, mode, stage } = call
    return (
      <div className="flex min-h-full flex-col items-center justify-center gap-6 bg-[color-mix(in_oklab,var(--primary)_14%,var(--background))] px-6 py-10 text-center">
        <div className="relative size-52 overflow-hidden rounded-full border-4 border-primary shadow-warm-lg">
          <Image
            src={contact.photo}
            alt={contact.name}
            fill
            className={cn('object-cover', stage === 'ringing' && 'animate-pulse')}
            sizes="208px"
          />
        </div>
        <div>
          <h1 className="text-4xl leading-tight">{contact.name}</h1>
          <p className="mt-2 text-2xl text-muted-foreground">
            {contact.relation} · {contact.city}
          </p>
        </div>
        <p className="text-2xl font-bold">
          {stage === 'ringing'
            ? `Ringing${mode === 'video' ? ' on video' : ''}…`
            : `Talking now · ${mode === 'video' ? 'Video call' : 'Voice call'} 00:14`}
        </p>
        {!online && (
          <p className="rounded-2xl border-2 border-warning bg-warning/15 px-4 py-3 text-lg font-bold">
            No internet — calling on the normal phone line instead
          </p>
        )}
        <BigButton
          tone="danger"
          size="xl"
          className="max-w-sm"
          onClick={() => {
            setCall(null)
            speak('The call has ended.')
          }}
          icon={<PhoneOff className="size-8" strokeWidth={2.75} />}
        >
          End call
        </BigButton>
      </div>
    )
  }

  return (
    <Screen title="Call your family" eyebrow="One tap is enough" back="/home">
      <div className="mb-5">
        <VoiceBar text={NARRATION} />
      </div>

      {!online && (
        <div className="mb-5 flex items-start gap-3 rounded-2xl border-2 border-warning bg-warning/15 p-4">
          <WifiOff className="mt-0.5 size-6 shrink-0" strokeWidth={2.5} />
          <p className="text-lg leading-relaxed font-semibold">
            No internet in Jorhat right now. Calls will go through the normal phone line instead —
            they will still connect.
          </p>
        </div>
      )}

      <ul className="flex flex-col gap-4">
        {CONTACTS.map((c) => (
          <li key={c.id}>
            <Card className="overflow-hidden p-0">
              <div className="flex items-center gap-4 p-4">
                <div className="relative size-24 shrink-0 overflow-hidden rounded-2xl border-2 border-border">
                  <Image src={c.photo} alt={c.name} fill className="object-cover" sizes="96px" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-2xl leading-tight">{c.name}</h2>
                  <p className="text-xl leading-snug text-muted-foreground">
                    {c.relation} · {c.city}
                  </p>
                  <p className="mt-1 text-base font-semibold text-muted-foreground">
                    Last spoke {c.lastCall.toLowerCase()}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 border-t-2 border-border">
                <button
                  type="button"
                  onClick={() => start(c, 'voice')}
                  className="flex min-h-[5rem] items-center justify-center gap-2 border-r-2 border-border bg-primary text-xl font-bold text-primary-foreground active:translate-y-[2px]"
                >
                  <PhoneCall className="size-7" strokeWidth={2.75} />
                  Voice
                </button>
                <button
                  type="button"
                  onClick={() => start(c, 'video')}
                  className="flex min-h-[5rem] items-center justify-center gap-2 bg-accent text-xl font-bold text-accent-foreground active:translate-y-[2px]"
                >
                  <Video className="size-7" strokeWidth={2.75} />
                  See face
                </button>
              </div>
            </Card>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
        Only these four people can call this phone. Nobody else can reach you here.
      </p>
    </Screen>
  )
}
