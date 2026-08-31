<div align="center">

# 🧠 SmritiCare

### AI-Based Cognitive Gaming & Memory Assistance Platform for Elderly Dementia Patients

*Bringing dignified, culturally rooted cognitive care to the North Eastern Region of India*

[![Smart India Hackathon 2026](https://img.shields.io/badge/Smart%20India%20Hackathon-2026-FF6B35?style=for-the-badge)](https://sih.gov.in)
[![Status](https://img.shields.io/badge/Status-Prototype-4CAF50?style=for-the-badge)]()
[![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)]()
[![Platform](https://img.shields.io/badge/Platform-Android%20%7C%20iOS%20%7C%20Tablet-8E44AD?style=for-the-badge)]()

</div>

---

## 📖 Overview

**SmritiCare** *(from Sanskrit "Smriti" — memory)* is an AI-powered cognitive gaming and memory assistance platform designed specifically for elderly dementia patients in India's North Eastern Region.

The NER is witnessing a gradual rise in age-related cognitive disorders, yet families in remote and rural areas struggle to access specialized neurological care, cognitive therapy, and long-term elderly support due to limited healthcare infrastructure and geographical barriers.

SmritiCare bridges that gap with an **offline-first, voice-enabled, multilingual** platform that turns evidence-based cognitive therapy into warm, familiar, everyday play — while giving caregivers the clinical visibility they need.

> **Two experiences. One product.**
> An ultra-simple *Patient Mode* for the elderly user, and a data-rich *Caregiver Dashboard* for families and healthcare workers.

---

## 🎯 The Problem

| Challenge | Impact |
|---|---|
| Limited neurological & cognitive therapy infrastructure in NER | Patients go undiagnosed and untreated for years |
| Geographical barriers and poor connectivity | Existing digital health tools are unusable |
| No culturally inclusive digital therapeutics | Low engagement, rapid abandonment |
| Caregiver burnout and lack of monitoring tools | No visibility into cognitive decline |
| Memory decline, confusion, anxiety, social isolation | Sharply reduced quality of life |

---

## ✨ Key Features

### 🎮 Adaptive Cognitive Games
Five therapy-backed game modules, each targeting a distinct cognitive domain:

| Game | Cognitive Domain | Cultural Anchor |
|---|---|---|
| **Face & Family Recall** | Long-term memory, recognition | User-uploaded family photographs |
| **Market Basket** | Working memory, recall | Regional vegetables, fruits and produce |
| **Daily Routine Order** | Sequencing, executive function | Familiar daily tasks and routines |
| **Sound & Song Match** | Auditory memory, emotional engagement | Regional folk music and instruments |
| **Pattern Weave** | Pattern & object recognition, attention | Traditional NER textile motifs |

### 🤖 AI Adaptive Difficulty Engine
- Continuously scores performance across memory, attention, recall speed and accuracy
- Auto-adjusts difficulty in real time so the patient is never bored and never overwhelmed
- Detects longitudinal decline trends and raises early-intervention flags for caregivers
- **No timers, no scores, no failure states** shown to the patient — only gentle encouragement

### 🗣️ Voice-First Multilingual Interface
Full voice guidance and regional language support for:

`Assamese` · `Bodo` · `Manipuri` · `Mizo` · `Khasi` · `Nagamese` · `Bengali` · `Hindi` · `English`

Every screen carries a large voice button. Nothing is icon-only. Nothing requires reading.

### ⏰ Smart Reminders
Medicines · Hydration · Daily activities · Medical appointments — delivered as full-screen, voice-announced alerts with photo identification of the medicine and a single large **Done** button.

### 📊 Caregiver & Healthcare Worker Dashboard
- Cognitive performance trends over weeks and months
- Domain-wise breakdown: memory, attention, recall
- Engagement streaks and activity levels
- Missed-medicine and missed-activity alerts
- Mood check-in trend tracking
- Decline-risk warning banners
- One-tap **Export report for doctor**

### 📡 Offline-First Architecture
Designed for low-connectivity NER geography. All games, reminders and progress logging work fully offline, with transparent sync status and automatic background synchronization once a connection returns.

### 👨‍👩‍👧 Family Connect
One-tap voice and video calling to saved family members using large photo buttons — combating social isolation, which is a documented accelerant of cognitive decline.

### 🔒 Secure Patient Data Management
Encrypted local storage, encrypted sync, role-based access separation between patient and caregiver, and consent-driven data sharing.

---

## ♿ Accessibility-First Design Principles

SmritiCare's interface is engineered around the real motor, visual and cognitive constraints of elderly users:

- **Minimum 20px body text**, 28px+ headings, no thin font weights
- **64px minimum tap targets** with generous spacing between them
- **Maximum 2–3 actions per screen** — one clear path forward, always
- **Warm, calming palette** of soft greens, earthy terracotta and cream, inspired by NER textiles and landscapes — never clinical white-and-blue
- **Icon + text labels together**, never icon alone
- **No nested menus**, no hidden gestures, no jargon
- **Three themes:** Light, Dark, and a dedicated High-Contrast accessibility theme
- **Live-preview settings** for text size, voice speed and contrast

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     PRESENTATION LAYER                       │
│   Patient Mode (Simple, Voice-First)  │  Caregiver Mode     │
│   Flutter / React Native              │  Web Dashboard      │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                    LOCAL-FIRST LAYER                         │
│   SQLite Cache  │  Offline Game Engine  │  Sync Queue       │
│   On-device TTS/STT  │  Encrypted Local Store               │
└──────────────────────┬──────────────────────────────────────┘
                       │  (syncs when connectivity available)
┌──────────────────────▼──────────────────────────────────────┐
│                     APPLICATION LAYER                        │
│   REST / GraphQL API  │  Auth & RBAC  │  Alert Service      │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                    INTELLIGENCE LAYER                        │
│   Adaptive Difficulty Model  │  Decline-Trend Detection     │
│   Performance Scoring Engine │  Multilingual NLP/TTS        │
└──────────────────────┬──────────────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────────────┐
│                       DATA LAYER                             │
│   Encrypted Patient Records  │  Session Logs  │  Analytics  │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Mobile App** | Flutter *(single codebase for Android, iOS & tablet)* |
| **Caregiver Dashboard** | React + Tailwind CSS |
| **Backend** | Node.js + Express |
| **Database** | PostgreSQL *(cloud)* + SQLite *(on-device offline store)* |
| **AI / ML** | Python, scikit-learn / TensorFlow Lite *(on-device inference)* |
| **Voice** | On-device TTS & STT with regional language models |
| **Sync** | Conflict-resolving delta sync with offline queue |
| **Security** | AES-256 at rest, TLS in transit, JWT + role-based access control |
| **Charts & Analytics** | Recharts / Chart.js |

---

## 📱 App Screens

<div align="center">

| | | |
|:---:|:---:|:---:|
| Splash & Language Select | Gentle Onboarding | Patient Home |
| Cognitive Games Hub | In-Game Experience | Adaptive AI View |
| Reminders & Alerts | Caregiver Dashboard | Caregiver Alerts Feed |
| Offline Sync Status | Family Connect | Accessibility Settings |

</div>

> 📸 *Add your prototype screenshots to a `/screenshots` folder and embed them here.*

```markdown
<!-- Example -->
![Patient Home](screenshots/patient-home.png)
![Caregiver Dashboard](screenshots/caregiver-dashboard.png)
```

---

## 🚀 Getting Started

### Prerequisites
```bash
Flutter SDK  >= 3.19
Node.js      >= 18.x
PostgreSQL   >= 14
Python       >= 3.10
```

### Installation

```bash
# Clone the repository
git clone https://github.com/<NiteshKumarGupta-dev>/smriticare.git
cd smriticare

# --- Mobile App ---
cd mobile
flutter pub get
flutter run

# --- Backend ---
cd ../backend
npm install
cp .env.example .env        # add your credentials
npm run dev

# --- Caregiver Dashboard ---
cd ../dashboard
npm install
npm run dev
```

### Environment Variables

```env
DATABASE_URL=postgresql://user:password@localhost:5432/smriticare
JWT_SECRET=your_secret_key
ML_SERVICE_URL=http://localhost:8000
```

---

## 🌍 Impact

| Metric | Outcome |
|---|---|
| **Early intervention** | Detects cognitive decline trends before clinical presentation |
| **Access** | Delivers therapy to villages with no neurologist within 100km |
| **Affordability** | Runs on entry-level Android devices, no subscription required |
| **Cultural fit** | Regional language and familiar imagery drive sustained engagement |
| **Caregiver relief** | Replaces guesswork with objective, shareable clinical data |
| **Emotional well-being** | Reduces isolation through family connect and mood tracking |

Aligned with **National Programme for Health Care of the Elderly (NPHCE)** and **Ayushman Bharat Digital Mission** objectives.

---

## 🗺️ Roadmap

- [x] Elderly-first UI/UX design system
- [x] Five adaptive cognitive game modules
- [x] Multilingual voice interface
- [x] Caregiver monitoring dashboard
- [x] Offline-first sync architecture
- [ ] Clinical validation with NER geriatric care centres
- [ ] ASHA / Anganwadi worker field-deployment mode
- [ ] Integration with ABDM health records
- [ ] Wearable integration for sleep and activity signals
- [ ] Expansion to additional Indian regional languages

---

## 👥 Team

| Name | Role |
|---|---|
| *Sumit Yadav* | Team Lead · Product & UI/UX |
| *Nitesh Kumar* | Frontend Development |
| *Mohit Kumar* | Backend Development |
| *Nikhil* | AI / ML |
| *Vikas* | Research & Documentation |
| *Priyanka* | Testing & Presentation |

**Institution:** *Your College Name*
**Problem Statement:** AI-Based Cognitive Gaming and Memory Assistance Platform for Elderly Dementia Patients in the North Eastern Region (NER)
**Event:** Smart India Hackathon 2026

---

## 🤝 Contributing

Contributions are welcome. Please open an issue to discuss any proposed change before submitting a pull request.

```bash
git checkout -b feature/your-feature
git commit -m "Add your feature"
git push origin feature/your-feature
```

---

## 📄 License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

---

<div align="center">

### Built with care, for those who cared for us first. 💚

*SmritiCare — because every memory deserves to be held onto.*

</div>
