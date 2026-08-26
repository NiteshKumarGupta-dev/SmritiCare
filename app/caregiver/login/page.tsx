'use client'

import { ArrowLeft, CircleAlert, Loader2, Lock, ShieldCheck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { BigButton, Card } from '@/components/kit'
import { CAREGIVER, PATIENT } from '@/lib/data'

export default function CaregiverLogin() {
  const router = useRouter()
  const [email, setEmail] = useState(CAREGIVER.email)
  const [pin, setPin] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'error'>('idle')

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (pin.length < 4) {
      setStatus('error')
      return
    }
    setStatus('loading')
    setTimeout(() => router.push('/caregiver'), 1100)
  }

  return (
    <div className="flex min-h-full flex-col bg-[color-mix(in_oklab,var(--foreground)_5%,var(--background))]">
      <header className="flex items-center gap-3 px-4 py-3">
        <Link
          href="/home"
          aria-label="Back to the patient app"
          className="flex size-14 shrink-0 items-center justify-center rounded-2xl border-2 border-border bg-card"
        >
          <ArrowLeft className="size-7" strokeWidth={2.75} />
        </Link>
        <p className="text-base font-bold tracking-[0.14em] text-muted-foreground uppercase">
          Caregiver mode
        </p>
      </header>

      <div className="flex flex-1 flex-col justify-center px-5 pb-10">
        <div className="mb-6 flex items-center gap-4">
          <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl border-2 border-border">
            <Image
              src={CAREGIVER.photo}
              alt={CAREGIVER.name}
              fill
              className="object-cover"
              sizes="80px"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-3xl leading-tight">{CAREGIVER.name}</h1>
            <p className="text-lg leading-snug text-muted-foreground">
              {CAREGIVER.relation} · {CAREGIVER.city}
            </p>
          </div>
        </div>

        <Card className="p-5">
          <p className="mb-4 text-lg leading-relaxed">
            Sign in to see {PATIENT.shortName}&apos;s cognitive reports. This data is never shown
            inside the patient app.
          </p>

          <form onSubmit={submit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-2">
              <span className="text-lg font-bold">Email</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-h-[4rem] rounded-xl border-2 border-border bg-background px-4 text-xl font-semibold focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-lg font-bold">4-digit PIN</span>
              <input
                type="password"
                inputMode="numeric"
                maxLength={6}
                value={pin}
                placeholder="Any 4 digits for the demo"
                onChange={(e) => {
                  setPin(e.target.value)
                  if (status === 'error') setStatus('idle')
                }}
                className="min-h-[4rem] rounded-xl border-2 border-border bg-background px-4 text-2xl font-bold tracking-[0.4em] focus-visible:ring-4 focus-visible:ring-ring focus-visible:outline-none"
              />
            </label>

            {status === 'error' && (
              <p
                role="alert"
                className="flex items-start gap-2 rounded-xl border-2 border-destructive bg-destructive/12 p-3 text-lg leading-snug font-semibold"
              >
                <CircleAlert className="mt-0.5 size-6 shrink-0" strokeWidth={2.5} />
                That PIN is too short. Enter at least 4 digits.
              </p>
            )}

            <BigButton
              type="submit"
              size="xl"
              disabled={status === 'loading'}
              icon={
                status === 'loading' ? (
                  <Loader2 className="size-7 animate-spin" strokeWidth={2.75} />
                ) : (
                  <Lock className="size-7" strokeWidth={2.75} />
                )
              }
            >
              {status === 'loading' ? 'Signing in…' : 'Open caregiver dashboard'}
            </BigButton>
          </form>
        </Card>

        <p className="mt-6 flex items-start gap-3 text-base leading-relaxed text-muted-foreground">
          <ShieldCheck className="mt-0.5 size-5 shrink-0" strokeWidth={2.5} />
          Reports stay on the device and on {PATIENT.shortName}&apos;s consented care record. Only
          Priyanka and Dr. Rituparna Sharma can open them.
        </p>
      </div>
    </div>
  )
}
