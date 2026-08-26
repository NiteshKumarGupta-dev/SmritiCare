export type LanguageCode =
  | 'as'
  | 'brx'
  | 'mni'
  | 'lus'
  | 'kha'
  | 'nag'
  | 'bn'
  | 'hi'
  | 'en'

export type Language = {
  code: LanguageCode
  native: string
  english: string
  region: string
  /** Spoken sample used by the speaker icon on each language card */
  sample: string
  script: 'bengali' | 'devanagari' | 'latin'
}

export const LANGUAGES: Language[] = [
  {
    code: 'as',
    native: 'অসমীয়া',
    english: 'Assamese',
    region: 'Assam',
    sample: 'Assamese. Nomoskar. Tap here to continue in Assamese.',
    script: 'bengali',
  },
  {
    code: 'brx',
    native: 'बड़ो',
    english: 'Bodo',
    region: 'Kokrajhar, Assam',
    sample: 'Bodo. Oi. Tap here to continue in Bodo.',
    script: 'devanagari',
  },
  {
    code: 'mni',
    native: 'মৈতৈলোন্',
    english: 'Manipuri',
    region: 'Imphal, Manipur',
    sample: 'Manipuri, Meiteilon. Khurumjari. Tap here to continue in Manipuri.',
    script: 'bengali',
  },
  {
    code: 'lus',
    native: 'Mizo ṭawng',
    english: 'Mizo',
    region: 'Aizawl, Mizoram',
    sample: 'Mizo. Chibai. Tap here to continue in Mizo.',
    script: 'latin',
  },
  {
    code: 'kha',
    native: 'Ka Ktien Khasi',
    english: 'Khasi',
    region: 'Shillong, Meghalaya',
    sample: 'Khasi. Khublei. Tap here to continue in Khasi.',
    script: 'latin',
  },
  {
    code: 'nag',
    native: 'Nagamese',
    english: 'Nagamese',
    region: 'Dimapur, Nagaland',
    sample: 'Nagamese. Kiman bhal ase. Tap here to continue in Nagamese.',
    script: 'latin',
  },
  {
    code: 'bn',
    native: 'বাংলা',
    english: 'Bengali',
    region: 'Barak Valley, Tripura',
    sample: 'Bengali. Nomoskar. Tap here to continue in Bengali.',
    script: 'bengali',
  },
  {
    code: 'hi',
    native: 'हिन्दी',
    english: 'Hindi',
    region: 'All India',
    sample: 'Hindi. Namaste. Tap here to continue in Hindi.',
    script: 'devanagari',
  },
  {
    code: 'en',
    native: 'English',
    english: 'English',
    region: 'All India',
    sample: 'English. Hello. Tap here to continue in English.',
    script: 'latin',
  },
]

/* ------------------------------------------------------------------ */
/* The person using the app                                            */
/* ------------------------------------------------------------------ */

export const PATIENT = {
  name: 'Anjali Baruah',
  shortName: 'Anjali',
  respectfulName: 'Anjali Baideo',
  age: 76,
  town: 'Jorhat, Assam',
  photo: '/images/elder-portrait.png',
  diagnosis: 'Mild cognitive impairment (MMSE 23/30)',
  since: 'March 2024',
  caregiverPhone: '+91 98640 21847',
}

export const CAREGIVER = {
  name: 'Priyanka Baruah',
  relation: 'Daughter · Primary caregiver',
  city: 'Guwahati, Assam',
  photo: '/images/caregiver-avatar.png',
  email: 'priyanka.baruah@gmail.com',
}

export const DOCTOR = {
  name: 'Dr. Rituparna Sharma',
  role: 'Consultant Neurologist',
  hospital: 'GNRC Hospitals, Dispur, Guwahati',
}

/* ------------------------------------------------------------------ */
/* Family contacts                                                     */
/* ------------------------------------------------------------------ */

export type Contact = {
  id: string
  name: string
  relation: string
  city: string
  photo: string
  phone: string
  lastCall: string
  favourite?: boolean
}

export const CONTACTS: Contact[] = [
  {
    id: 'priyanka',
    name: 'Priyanka',
    relation: 'Daughter',
    city: 'Guwahati',
    photo: '/images/family-daughter.png',
    phone: '+91 98640 21847',
    lastCall: 'Yesterday, 7:10 pm',
    favourite: true,
  },
  {
    id: 'bhaskar',
    name: 'Bhaskar',
    relation: 'Son',
    city: 'Shillong',
    photo: '/images/family-son.png',
    phone: '+91 94361 55208',
    lastCall: '3 days ago',
    favourite: true,
  },
  {
    id: 'rishav',
    name: 'Rishav',
    relation: 'Grandson',
    city: 'Imphal',
    photo: '/images/family-grandson.png',
    phone: '+91 70021 47739',
    lastCall: 'Sunday morning',
  },
  {
    id: 'nirmali',
    name: 'Nirmali',
    relation: 'Sister',
    city: 'Aizawl',
    photo: '/images/family-sister.png',
    phone: '+91 88110 63924',
    lastCall: 'Last week',
  },
]

/* ------------------------------------------------------------------ */
/* Reminders                                                           */
/* ------------------------------------------------------------------ */

export type Reminder = {
  id: string
  kind: 'medicine' | 'water' | 'activity' | 'appointment'
  title: string
  detail: string
  time: string
  photo: string
  done?: boolean
  missed?: boolean
}

export const REMINDERS: Reminder[] = [
  {
    id: 'r1',
    kind: 'medicine',
    title: 'Donepezil 5 mg',
    detail: 'One white tablet, after breakfast',
    time: '8:30 am',
    photo: '/images/med-white-tablet.png',
    done: true,
  },
  {
    id: 'r2',
    kind: 'water',
    title: 'Drink one glass of water',
    detail: 'Mid-morning',
    time: '11:00 am',
    photo: '/images/water-glass.png',
    done: true,
  },
  {
    id: 'r3',
    kind: 'medicine',
    title: 'Vitamin B12 capsule',
    detail: 'One yellow capsule, after lunch',
    time: '2:00 pm',
    photo: '/images/med-yellow-capsule.png',
  },
  {
    id: 'r4',
    kind: 'activity',
    title: 'Evening tea and walk',
    detail: 'Ten minutes in the courtyard with Bhaben',
    time: '4:30 pm',
    photo: '/images/routine-cup.png',
  },
  {
    id: 'r5',
    kind: 'appointment',
    title: 'Dr. Rituparna Sharma',
    detail: 'Memory clinic review · GNRC Dispur',
    time: 'Thursday, 10:15 am',
    photo: '/images/hills-dawn.png',
  },
]

/* ------------------------------------------------------------------ */
/* Games                                                               */
/* ------------------------------------------------------------------ */

export type GameMeta = {
  slug: string
  name: string
  tagline: string
  domain: string
  difficulty: 'Gentle' | 'Steady' | 'Stronger'
  image: string
  minutes: number
}

export const GAMES: GameMeta[] = [
  {
    slug: 'face-family-recall',
    name: 'Face & Family Recall',
    tagline: 'Who is in this photograph?',
    domain: 'Recognition memory',
    difficulty: 'Gentle',
    image: '/images/family-group.png',
    minutes: 4,
  },
  {
    slug: 'market-basket',
    name: 'Market Basket',
    tagline: 'Remember what was in the basket',
    domain: 'Working memory',
    difficulty: 'Steady',
    image: '/images/veg-lai-saak.png',
    minutes: 5,
  },
  {
    slug: 'daily-routine-order',
    name: 'Daily Routine Order',
    tagline: 'Put the steps of making tea in order',
    domain: 'Sequencing',
    difficulty: 'Steady',
    image: '/images/routine-pour.png',
    minutes: 4,
  },
  {
    slug: 'sound-song-match',
    name: 'Sound & Song Match',
    tagline: 'Which instrument is playing?',
    domain: 'Auditory recall',
    difficulty: 'Gentle',
    image: '/images/instrument-dhol.png',
    minutes: 3,
  },
  {
    slug: 'pattern-weave',
    name: 'Pattern Weave',
    tagline: 'Find the cloth with the same weave',
    domain: 'Visual attention',
    difficulty: 'Stronger',
    image: '/images/textile-mekhela.png',
    minutes: 5,
  },
]

export type Choice = { id: string; label: string; sub?: string; image: string }
export type Question = {
  prompt: string
  spoken: string
  choices: Choice[]
  answerId: string
  /** shown as a soft hint after one wrong attempt */
  hint: string
}

export const QUESTIONS: Record<string, Question[]> = {
  'face-family-recall': [
    {
      prompt: 'Who is this?',
      spoken: 'Take your time. Who is this in the photograph?',
      hint: 'She calls you every evening from Guwahati.',
      choices: [
        { id: 'priyanka', label: 'Priyanka', sub: 'Daughter', image: '/images/family-daughter.png' },
        { id: 'nirmali', label: 'Nirmali', sub: 'Sister', image: '/images/family-sister.png' },
      ],
      answerId: 'priyanka',
    },
    {
      prompt: 'Who lives in Shillong?',
      spoken: 'Which of these two people lives in Shillong?',
      hint: 'He drove you to the Umiam lake last winter.',
      choices: [
        { id: 'bhaskar', label: 'Bhaskar', sub: 'Son', image: '/images/family-son.png' },
        { id: 'rishav', label: 'Rishav', sub: 'Grandson', image: '/images/family-grandson.png' },
      ],
      answerId: 'bhaskar',
    },
    {
      prompt: 'Who is your grandson?',
      spoken: 'One of these is your grandson. Which one?',
      hint: 'He is the youngest in the family, studying in Imphal.',
      choices: [
        { id: 'rishav', label: 'Rishav', sub: 'Grandson', image: '/images/family-grandson.png' },
        { id: 'bhaskar', label: 'Bhaskar', sub: 'Son', image: '/images/family-son.png' },
      ],
      answerId: 'rishav',
    },
  ],
  'market-basket': [
    {
      prompt: 'Which one was in the basket?',
      spoken: 'You saw a basket a moment ago. Which one of these was inside it?',
      hint: 'It was the green leafy one you cook with rice.',
      choices: [
        { id: 'lai', label: 'Lai saak', sub: 'Mustard greens', image: '/images/veg-lai-saak.png' },
        { id: 'pumpkin', label: 'Pumpkin', sub: 'Lao', image: '/images/veg-pumpkin.png' },
      ],
      answerId: 'lai',
    },
    {
      prompt: 'Which one was in the basket?',
      spoken: 'And which of these two was also in the basket?',
      hint: 'It grows in the bamboo grove behind the house.',
      choices: [
        { id: 'bamboo', label: 'Bamboo shoot', sub: 'Khorisa', image: '/images/veg-bamboo-shoot.png' },
        { id: 'pineapple', label: 'Pineapple', sub: 'Anaros', image: '/images/veg-pineapple.png' },
      ],
      answerId: 'bamboo',
    },
    {
      prompt: 'Which one was NOT in the basket?',
      spoken: 'This time, choose the one that was not in the basket.',
      hint: 'The very hot one from Nagaland was not there today.',
      choices: [
        { id: 'chilli', label: 'King chilli', sub: 'Bhut jolokia', image: '/images/veg-king-chilli.png' },
        { id: 'banana', label: 'Banana', sub: 'Kol', image: '/images/veg-banana.png' },
      ],
      answerId: 'chilli',
    },
  ],
  'daily-routine-order': [
    {
      prompt: 'What comes first when making tea?',
      spoken: 'You are making red tea. What do you do first?',
      hint: 'Nothing can be made before the water is hot.',
      choices: [
        { id: 'kettle', label: 'Boil the water', image: '/images/routine-kettle.png' },
        { id: 'cup', label: 'Drink the tea', image: '/images/routine-cup.png' },
      ],
      answerId: 'kettle',
    },
    {
      prompt: 'What comes next?',
      spoken: 'The water is boiling. What comes next?',
      hint: 'The leaves go in before the tea can be poured.',
      choices: [
        { id: 'leaves', label: 'Add the tea leaves', image: '/images/routine-tea-leaves.png' },
        { id: 'pour', label: 'Pour into the cup', image: '/images/routine-pour.png' },
      ],
      answerId: 'leaves',
    },
    {
      prompt: 'And the last step?',
      spoken: 'The tea has brewed. What is the last step?',
      hint: 'Sit down and enjoy it with a biscuit.',
      choices: [
        { id: 'cup', label: 'Drink the tea', image: '/images/routine-cup.png' },
        { id: 'kettle', label: 'Boil the water', image: '/images/routine-kettle.png' },
      ],
      answerId: 'cup',
    },
  ],
  'sound-song-match': [
    {
      prompt: 'Which instrument did you hear?',
      spoken: 'Listen. That is a Bihu drum. Which picture matches the sound?',
      hint: 'It is the drum played with both hands during Bihu.',
      choices: [
        { id: 'dhol', label: 'Dhol', sub: 'Bihu drum', image: '/images/instrument-dhol.png' },
        { id: 'pena', label: 'Pena', sub: 'Manipuri fiddle', image: '/images/instrument-pena.png' },
      ],
      answerId: 'dhol',
    },
    {
      prompt: 'Which instrument did you hear?',
      spoken: 'Listen again. A soft breathy sound. Which one is it?',
      hint: 'It is made from a single piece of bamboo.',
      choices: [
        { id: 'flute', label: 'Bamboo flute', sub: 'Bahi', image: '/images/instrument-bamboo-flute.png' },
        { id: 'dhol', label: 'Dhol', sub: 'Bihu drum', image: '/images/instrument-dhol.png' },
      ],
      answerId: 'flute',
    },
    {
      prompt: 'Which instrument did you hear?',
      spoken: 'This one is bowed, from Manipur. Which picture matches?',
      hint: 'A single string, played with a small bow.',
      choices: [
        { id: 'pena', label: 'Pena', sub: 'Manipuri fiddle', image: '/images/instrument-pena.png' },
        { id: 'flute', label: 'Bamboo flute', sub: 'Bahi', image: '/images/instrument-bamboo-flute.png' },
      ],
      answerId: 'pena',
    },
  ],
  'pattern-weave': [
    {
      prompt: 'Which cloth has the same weave?',
      spoken: 'Look at the cloth on top. Which of these two has the same weave?',
      hint: 'Look for the red and black bands.',
      choices: [
        { id: 'naga', label: 'Naga shawl', image: '/images/textile-naga.png' },
        { id: 'puan', label: 'Mizo puan', image: '/images/textile-puan.png' },
      ],
      answerId: 'naga',
    },
    {
      prompt: 'Which cloth has the same weave?',
      spoken: 'And now? Take as long as you like.',
      hint: 'The golden threads of a mekhela sador.',
      choices: [
        { id: 'mekhela', label: 'Mekhela sador', image: '/images/textile-mekhela.png' },
        { id: 'naga', label: 'Naga shawl', image: '/images/textile-naga.png' },
      ],
      answerId: 'mekhela',
    },
    {
      prompt: 'Which cloth has the same weave?',
      spoken: 'One more. Which cloth matches?',
      hint: 'The white cloth with fine stripes from Mizoram.',
      choices: [
        { id: 'puan', label: 'Mizo puan', image: '/images/textile-puan.png' },
        { id: 'mekhela', label: 'Mekhela sador', image: '/images/textile-mekhela.png' },
      ],
      answerId: 'puan',
    },
  ],
}

/* ------------------------------------------------------------------ */
/* Caregiver analytics                                                 */
/* ------------------------------------------------------------------ */

export const WEEKLY_TREND = [
  { week: 'Week 1', label: '2 Jun', attention: 74, memory: 71, recall: 69 },
  { week: 'Week 2', label: '9 Jun', attention: 76, memory: 70, recall: 67 },
  { week: 'Week 3', label: '16 Jun', attention: 72, memory: 66, recall: 64 },
  { week: 'Week 4', label: '23 Jun', attention: 71, memory: 63, recall: 60 },
  { week: 'Week 5', label: '30 Jun', attention: 69, memory: 61, recall: 57 },
  { week: 'Week 6', label: '7 Jul', attention: 70, memory: 58, recall: 54 },
  { week: 'Week 7', label: '14 Jul', attention: 68, memory: 56, recall: 51 },
  { week: 'Week 8', label: '21 Jul', attention: 67, memory: 54, recall: 49 },
]

export const ENGAGEMENT = [
  { day: 'Mon', sessions: 2, minutes: 11 },
  { day: 'Tue', sessions: 2, minutes: 9 },
  { day: 'Wed', sessions: 1, minutes: 4 },
  { day: 'Thu', sessions: 3, minutes: 14 },
  { day: 'Fri', sessions: 2, minutes: 10 },
  { day: 'Sat', sessions: 0, minutes: 0 },
  { day: 'Sun', sessions: 2, minutes: 12 },
]

export const MOOD_TREND = [
  { day: 'Mon', mood: 4 },
  { day: 'Tue', mood: 4 },
  { day: 'Wed', mood: 2 },
  { day: 'Thu', mood: 3 },
  { day: 'Fri', mood: 4 },
  { day: 'Sat', mood: 2 },
  { day: 'Sun', mood: 3 },
]

export const DOMAIN_SCORES = [
  { domain: 'Attention', score: 67, change: -1, note: 'Holding steady for three weeks' },
  { domain: 'Short-term memory', score: 54, change: -9, note: 'Slipping — 9 points in 8 weeks' },
  { domain: 'Delayed recall', score: 49, change: -12, note: 'Largest decline. Flag to doctor' },
  { domain: 'Sequencing', score: 71, change: 2, note: 'Improved with the tea routine game' },
]

export type Alert = {
  id: string
  severity: 'critical' | 'warning' | 'info'
  title: string
  detail: string
  time: string
  place: string
}

export const ALERTS: Alert[] = [
  {
    id: 'a1',
    severity: 'critical',
    title: 'Delayed recall down 12 points in 8 weeks',
    detail:
      'SmritiCare compared 8 weeks of Face & Family Recall sessions. The rate of decline crossed the review threshold. Book a memory clinic review with Dr. Rituparna Sharma.',
    time: 'Today, 6:05 am',
    place: 'Adaptive engine · weekly review',
  },
  {
    id: 'a2',
    severity: 'critical',
    title: 'Afternoon medicine missed twice this week',
    detail:
      'Vitamin B12 (2:00 pm) was not marked done on Wednesday or Saturday. Both were days with no game session either.',
    time: 'Today, 3:12 pm',
    place: 'Reminders · Jorhat home',
  },
  {
    id: 'a3',
    severity: 'warning',
    title: 'No activity on Saturday',
    detail:
      'First full day without a session in five weeks. Mood was also logged as low that morning.',
    time: 'Sunday, 9:40 am',
    place: 'Engagement monitor',
  },
  {
    id: 'a4',
    severity: 'warning',
    title: 'Difficulty auto-reduced in Market Basket',
    detail:
      'Basket size dropped from 5 items to 3 items after two consecutive sessions below 40% accuracy. This is expected behaviour, shared for your awareness.',
    time: 'Saturday, 5:20 pm',
    place: 'Adaptive engine',
  },
  {
    id: 'a5',
    severity: 'info',
    title: '11-day game streak reached',
    detail: 'Anjali has played on 11 consecutive days. Sequencing scores improved by 2 points.',
    time: 'Friday, 7:02 pm',
    place: 'Engagement monitor',
  },
  {
    id: 'a6',
    severity: 'info',
    title: '12 activities synced from offline',
    detail:
      'The Jorhat home was offline from 1:10 pm to 4:35 pm. All 12 saved activities have now been uploaded.',
    time: 'Friday, 4:35 pm',
    place: 'Sync · Jorhat home',
  },
]

export const MOODS = [
  { id: 'happy', face: '😊', label: 'Happy', value: 5 },
  { id: 'calm', face: '🙂', label: 'Alright', value: 4 },
  { id: 'tired', face: '😐', label: 'Tired', value: 3 },
  { id: 'sad', face: '🙁', label: 'Sad', value: 2 },
  { id: 'upset', face: '😢', label: 'Upset', value: 1 },
]

export const OFFLINE_QUEUE = [
  { id: 'q1', label: 'Market Basket session', detail: '5 questions · 1:12 pm', size: '18 KB' },
  { id: 'q2', label: 'Donepezil marked done', detail: '8:34 am', size: '2 KB' },
  { id: 'q3', label: 'Mood check-in · Alright', detail: '8:40 am', size: '1 KB' },
  { id: 'q4', label: 'Water reminder done', detail: '11:04 am', size: '1 KB' },
  { id: 'q5', label: 'Pattern Weave session', detail: '6 questions · 1:31 pm', size: '22 KB' },
  { id: 'q6', label: 'Face & Family Recall session', detail: '4 questions · 2:02 pm', size: '16 KB' },
  { id: 'q7', label: 'Voice note to Priyanka', detail: '2:15 pm', size: '96 KB' },
  { id: 'q8', label: 'Daily Routine Order session', detail: '3 questions · 2:40 pm', size: '12 KB' },
  { id: 'q9', label: 'Mood check-in · Tired', detail: '3:00 pm', size: '1 KB' },
  { id: 'q10', label: 'Sound & Song Match session', detail: '5 questions · 3:20 pm', size: '15 KB' },
  { id: 'q11', label: 'Evening walk marked done', detail: '4:38 pm', size: '1 KB' },
  { id: 'q12', label: 'Adaptive difficulty change', detail: '4:40 pm', size: '3 KB' },
]

export function todayInWords() {
  return 'Monday, 21st July'
}
