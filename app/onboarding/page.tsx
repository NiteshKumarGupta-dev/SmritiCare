'use client'

import { ArrowLeft, ArrowRight, Camera, Check, ImagePlus, PhoneCall, User } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useRef, useState } from 'react'
import { useApp } from '@/components/app-provider'
import { BigButton, Card, VoiceBar } from '@/components/kit'
import { PATIENT } from '@/lib/data'
import { cn } from '@/lib/utils'

const STEPS = [
  {
    key: 'you',
    eyebrow: 'Step 2 of 4',
    title: 'What may we call you?',
    help: 'Your name will greet you every morning.',
    spoken:
      'What may we call you? Type your name here, or ask a family member to help. Your name will greet you every morning.',
  },
  {
    key: 'photo',
    eyebrow: 'Step 3 of 4',
    title: 'Add a photo of you',
    help: 'A familiar face makes the app feel like home.',
    spoken:
      'Now, add a photo of yourself. A familiar face makes the app feel like home. You can pick one of these, or take a new photo.',
  },
  {
    key: 'caregiver',
    eyebrow: 'Step 4 of 4',
    title: "Who should we call for help?",
    help: 'One phone number is enough. We will never share it.',
    spoken:
      'Last question. Who should we call if you need help? One phone number is enough, and we will never share it.',
  },
] as const

const SUGGESTED = [
  { src: '/images/elder-portrait.png', label: 'Just taken' },
  { src: '/images/family-group.png', label: 'Bihu, 2023' },
  { src: '/images/family-sister.png', label: 'With Nirmali' },
]

export default function Onboarding() {
  const router = useRouter()
  const { profile, setProfile, setOnboarded, speak } = useApp()
  const [step, setStep] = useState(0)
  const [name, setName] = useState(PATIENT.name)
  const [age, setAge] = useState(String(PATIENT.age))
  const [photo, setPhoto] = useState(profile.photo)
  const [phone, setPhone] = useState(PATIENT.caregiverPhone)
  const fileRef = useRef<HTMLInputElement>(null)
  const current = STEPS[step]

  function next() {
    if (step < STEPS.length - 1) {
      const s = step + 1
      setStep(s)
      speak(STEPS[s].spoken)
      return
    }
    setProfile({ name, age: Number(age) || PATIENT.age, photo, caregiverPhone: phone })
    setOnboarded(true)
    speak(`Thank you, ${name.split(' ')[0]}. Everything is ready.`)
    router.push('/home')
  }

  function back() {
    if (step === 0) {
      router.push('/')
      return
    }
    setStep(step - 1)
  }

  return (
    <div className="flex min-h-full flex-col px-4 pt-4 pb-8">
      <div className="mb-4 flex items-center gap-3">
        <button
          type="button"
          onClick={back}
          aria-label="Go back"
          className="flex size-16 shrink-0 items-center justify-center rounded-2xl border-2 border-border bg-card"
        >
          <ArrowLeft className="size-8" strokeWidth={2.75} />
        </button>
        <div className="flex flex-1 gap-2" aria-hidden="true">
          {STEPS.map((s, i) => (
            <span
              key={s.key}
              className={cn(
                'h-3 flex-1 rounded-full border-2 border-border',
                i <= step ? 'bg-accent' : 'bg-secondary',
              )}
            />
          ))}
        </div>
      </div>

      <p className="text-base font-bold tracking-[0.16em] text-muted-foreground uppercase">
        {current.eyebrow}
      </p>
      <h1 className="mt-1 text-4xl">{current.title}</h1>
      <p className="mt-2 mb-4 text-xl leading-relaxed text-muted-foreground">{current.help}</p>

      <div className="mb-5">
        <VoiceBar text={current.spoken} label="Hear this question" />
      </div>

      {current.key === 'you' && (
        <div className="flex flex-col gap-4">
          <Field label="Your name" icon={<User className="size-7" strokeWidth={2.5} />}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              className="w-full bg-transparent text-3xl font-bold outline-none placeholder:text-muted-foreground/70"
              placeholder="Anjali Baruah"
            />
          </Field>
          <Field label="Your age" icon={<span className="text-2xl font-bold">৭৬</span>}>
            <input
              value={age}
              onChange={(e) => setAge(e.target.value.replace(/\D/g, '').slice(0, 3))}
              inputMode="numeric"
              className="w-full bg-transparent text-3xl font-bold outline-none"
              placeholder="76"
            />
          </Field>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Anything you type can be corrected later in Settings — nothing here is permanent.
          </p>
        </div>
      )}

      {current.key === 'photo' && (
        <div className="flex flex-col gap-4">
          <Card className="flex items-center gap-4 p-4">
            <div className="relative size-28 shrink-0 overflow-hidden rounded-2xl border-2 border-border">
              <Image src={photo} alt="Your chosen photo" fill className="object-cover" />
            </div>
            <div>
              <p className="text-2xl font-bold">This is you</p>
              <p className="text-lg text-muted-foreground">
                It will appear on your home screen each morning.
              </p>
            </div>
          </Card>

          <div className="grid grid-cols-3 gap-3">
            {SUGGESTED.map((s) => (
              <button
                key={s.src}
                type="button"
                onClick={() => setPhoto(s.src)}
                aria-pressed={photo === s.src}
                className={cn(
                  'overflow-hidden rounded-2xl border-2 text-left',
                  photo === s.src ? 'border-accent' : 'border-border',
                )}
              >
                <span className="relative block aspect-square w-full">
                  <Image src={s.src} alt={s.label} fill className="object-cover" />
                  {photo === s.src && (
                    <span className="absolute right-1 bottom-1 flex size-8 items-center justify-center rounded-full border-2 border-accent bg-accent text-accent-foreground">
                      <Check className="size-5" strokeWidth={3} />
                    </span>
                  )}
                </span>
                <span className="block px-2 py-2 text-base font-bold">{s.label}</span>
              </button>
            ))}
          </div>

          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="sr-only"
            onChange={(e) => {
              const f = e.target.files?.[0]
              if (f) setPhoto(URL.createObjectURL(f))
            }}
          />
          <BigButton
            tone="quiet"
            icon={<Camera className="size-7" strokeWidth={2.5} />}
            onClick={() => fileRef.current?.click()}
          >
            Take a new photo
          </BigButton>
          <BigButton
            tone="quiet"
            icon={<ImagePlus className="size-7" strokeWidth={2.5} />}
            onClick={() => fileRef.current?.click()}
          >
            Choose from the gallery
          </BigButton>
        </div>
      )}

      {current.key === 'caregiver' && (
        <div className="flex flex-col gap-4">
          <Field
            label="Family phone number"
            icon={<PhoneCall className="size-7" strokeWidth={2.5} />}
          >
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              inputMode="tel"
              className="w-full bg-transparent text-3xl font-bold outline-none"
              placeholder="+91 98640 21847"
            />
          </Field>
          <Card className="p-4">
            <p className="text-xl leading-relaxed">
              <span className="font-bold">Priyanka Baruah</span> in Guwahati will receive your
              alerts and can see your progress. She will be told if you miss medicine twice.
            </p>
          </Card>
        </div>
      )}

      <div className="sticky bottom-0 mt-auto -mx-4 border-t-2 border-border bg-background/95 px-4 pt-4 pb-2 backdrop-blur">
        <BigButton
          size="xl"
          icon={<ArrowRight className="size-8" strokeWidth={2.75} />}
          onClick={next}
          disabled={current.key === 'you' && name.trim().length < 2}
        >
          {step === STEPS.length - 1 ? 'Finish and start' : 'Next'}
        </BigButton>
      </div>
    </div>
  )
}

function Field({
  label,
  icon,
  children,
}: {
  label: string
  icon: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <label className="hc-outline block rounded-2xl border-2 border-border bg-card px-5 py-4 shadow-warm focus-within:border-accent">
      <span className="mb-2 flex items-center gap-2 text-lg font-bold text-muted-foreground">
        <span className="flex size-8 items-center justify-center text-foreground">{icon}</span>
        {label}
      </span>
      {children}
    </label>
  )
}
