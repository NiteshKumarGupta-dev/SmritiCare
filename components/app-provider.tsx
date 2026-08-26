'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import type { LanguageCode } from '@/lib/data'
import { PATIENT } from '@/lib/data'

export type ThemeMode = 'light' | 'dark' | 'hc'

type Profile = {
  name: string
  age: number
  photo: string
  caregiverPhone: string
}

type AppState = {
  language: LanguageCode
  setLanguage: (l: LanguageCode) => void

  profile: Profile
  setProfile: (p: Partial<Profile>) => void
  onboarded: boolean
  setOnboarded: (v: boolean) => void

  theme: ThemeMode
  setTheme: (t: ThemeMode) => void
  textScale: number
  setTextScale: (n: number) => void
  voiceSpeed: number
  setVoiceSpeed: (n: number) => void
  voiceEnabled: boolean
  setVoiceEnabled: (v: boolean) => void

  online: boolean
  setOnline: (v: boolean) => void
  queued: number
  setQueued: (n: number) => void

  mood: string | null
  setMood: (m: string) => void
  doneReminders: string[]
  toggleReminder: (id: string) => void

  /** Adaptive engine level, 1..5 */
  level: number
  setLevel: (n: number) => void

  speak: (text: string) => void
  stopSpeaking: () => void
  speaking: boolean
  caption: string | null
}

const Ctx = createContext<AppState | null>(null)

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<LanguageCode>('as')
  const [profileState, setProfileState] = useState<Profile>({
    name: PATIENT.name,
    age: PATIENT.age,
    photo: PATIENT.photo,
    caregiverPhone: PATIENT.caregiverPhone,
  })
  const [onboarded, setOnboarded] = useState(false)
  const [theme, setTheme] = useState<ThemeMode>('light')
  const [textScale, setTextScale] = useState(100)
  const [voiceSpeed, setVoiceSpeed] = useState(0.85)
  const [voiceEnabled, setVoiceEnabled] = useState(true)
  const [online, setOnline] = useState(true)
  const [queued, setQueued] = useState(0)
  const [mood, setMood] = useState<string | null>(null)
  const [doneReminders, setDoneReminders] = useState<string[]>(['r1', 'r2'])
  const [level, setLevel] = useState(3)
  const [speaking, setSpeaking] = useState(false)
  const [caption, setCaption] = useState<string | null>(null)
  const captionTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Theme + text-size are applied to <html> so every rem in the app responds.
  useEffect(() => {
    const el = document.documentElement
    el.classList.remove('dark', 'hc')
    if (theme === 'dark') el.classList.add('dark')
    if (theme === 'hc') el.classList.add('hc')
    el.style.colorScheme = theme === 'light' ? 'light' : 'dark'
  }, [theme])

  useEffect(() => {
    document.documentElement.style.setProperty('--app-root-font-size', `${textScale}%`)
  }, [textScale])

  const stopSpeaking = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
    }
    setSpeaking(false)
  }, [])

  const speak = useCallback(
    (text: string) => {
      if (!voiceEnabled) return
      setCaption(text)
      if (captionTimer.current) clearTimeout(captionTimer.current)
      captionTimer.current = setTimeout(
        () => setCaption(null),
        Math.min(14000, 2600 + text.length * 62),
      )

      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
      try {
        window.speechSynthesis.cancel()
        const u = new SpeechSynthesisUtterance(text)
        u.rate = voiceSpeed
        u.pitch = 1
        u.lang = 'en-IN'
        const indian = window.speechSynthesis
          .getVoices()
          .find((v) => v.lang === 'en-IN' || v.lang === 'hi-IN')
        if (indian) u.voice = indian
        u.onstart = () => setSpeaking(true)
        u.onend = () => setSpeaking(false)
        u.onerror = () => setSpeaking(false)
        window.speechSynthesis.speak(u)
      } catch {
        /* narration falls back to the on-screen caption */
      }
    },
    [voiceEnabled, voiceSpeed],
  )

  useEffect(() => stopSpeaking, [stopSpeaking])

  const value = useMemo<AppState>(
    () => ({
      language,
      setLanguage,
      profile: profileState,
      setProfile: (p) => setProfileState((prev) => ({ ...prev, ...p })),
      onboarded,
      setOnboarded,
      theme,
      setTheme,
      textScale,
      setTextScale,
      voiceSpeed,
      setVoiceSpeed,
      voiceEnabled,
      setVoiceEnabled,
      online,
      setOnline,
      queued,
      setQueued,
      mood,
      setMood,
      doneReminders,
      toggleReminder: (id) =>
        setDoneReminders((prev) =>
          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        ),
      level,
      setLevel,
      speak,
      stopSpeaking,
      speaking,
      caption,
    }),
    [
      language,
      profileState,
      onboarded,
      theme,
      textScale,
      voiceSpeed,
      voiceEnabled,
      online,
      queued,
      mood,
      doneReminders,
      level,
      speak,
      stopSpeaking,
      speaking,
      caption,
    ],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}
