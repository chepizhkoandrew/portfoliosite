// Professor Madrid — second own product (iOS Spanish-learning app).
// Sources: IOSSPANISHGAME repo (appstore/product-overview.md, docs/architecture.md,
// server/src/config.js, fastlane metadata), App Store lookup for id6782026883.
//
// METRICS: only real numbers are filled in. Every `value: null` entry is a
// placeholder the owner must fill in (search for "TODO:"). Null metrics are
// hidden in production and shown as amber TODO chips in `next dev`.

export const professormadridExperience = {
  id: 'professormadrid',
  slug: 'professormadrid',
  title: 'Product Founder',
  company: 'Professor Madrid',
  companyUrl: 'https://professormadrid.com',
  appStoreUrl: 'https://apps.apple.com/app/id6782026883',
  startYear: 2026,
  endYear: null,
  duration: '2026 - now',
  color: '#fbbf24',
  logo: '/experienceicons/professormadrid.png',
  overview: 'An AI Spanish tutor for iOS. The benchmark isn\'t Duolingo, it\'s a €50/hour native Spanish tutor.',

  description: [],
  achievements: [],

  metrics: [
    { label: 'Paying customers', value: '5', note: 'within the first 6 months' },
    { label: 'Sign-ups', value: '27', note: 'accounts created since launch' },
    { label: 'Free → paid conversion', value: '19%', note: '5 of 26 free-trial users bought treats' },
    { label: 'Marketing budget', value: '€0', note: 'organic only, built passively' },
  ],

  screenshots: [
    { src: '/projectscreens/professormadrid/hero_ai_nlp.jpg', alt: 'Home screen: learning modes and the course' },
    { src: '/projectscreens/professormadrid/see_and_hear.jpg', alt: 'Verb slot machine and AI audio dialogues' },
    { src: '/projectscreens/professormadrid/course_188_topics.jpg', alt: 'Structured course with 188 real-life topics' },
    { src: '/projectscreens/professormadrid/karaoke_verbs.jpg', alt: 'Generated songs with karaoke-style lyrics' },
    { src: '/projectscreens/professormadrid/camera_words.jpg', alt: 'Street View: vocabulary labelled on a real photo' },
    { src: '/projectscreens/professormadrid/roleplay.jpg', alt: 'Roleplay scene with an AI cast' },
    { src: '/projectscreens/professormadrid/words_schedule.jpg', alt: 'Personal spaced-repetition word schedule' },
    { src: '/projectscreens/professormadrid/learn_play_levelup.jpg', alt: 'Verb conjugation game and treat packs' },
  ],

  detailedContent: `
## Overview

Professor Madrid is my second product: an iOS app that teaches Spanish the way a private tutor does, through real conversation, instant voice feedback and lessons built around the learner's own life. Its mascot and namesake is Madrid, a real brown-and-white dog.

Every Spanish app I tried got one thing right and called it a method. Professor Madrid takes the thing each of them got right (real conversation, real-world vision, spaced repetition, roleplay, music) and puts it into one native AI tutor that remembers what you learned, where you struggle and how you like to be taught.

I built it alone, from the first commit in March 2026 to the App Store release in July 2026, and keep shipping: 170 builds so far. It grew passively, with no marketing budget.

## What the app does

- **Chat Tutor:** text or voice conversation on any topic; every tutor message is a real voice recording you can replay
- **Live Call (v1.5, in TestFlight):** a real-time spoken call with the tutor, which knows your profile and level
- **Street View:** photograph your kitchen or street and get a vocabulary lesson built from it
- **Roleplay:** unscripted scenes (a market stall, a job interview) with an AI cast that reacts to what you say
- **Structured course:** 188 real-life topics, each ending in a spoken quiz
- **Songs:** any word or phrase turned into a fully produced song, relearned karaoke-style
- **Seagull Steven:** a spaced-repetition companion that loops your hardest phrases
- **Verb Game:** a slot machine draws three -ar/-er/-ir verbs, then you conjugate the full matrix by voice

## Business model

- Free download with a one-time grant of free "treats" so new users can try every feature
- AI features run on treats; no subscription, nothing renews automatically
- Three consumable packs: **$5.99**, **$11.99** (+15% bonus) and **$24.99** (+25% bonus)
- Flat, predictable treat prices per action for the user, while the real AI cost of every call is metered server-side so margin per feature stays visible

## Architecture

- **iOS:** native SwiftUI app with SwiftData as the on-device store (offline-capable sessions, word bank, recordings)
- **API proxy:** Node.js/Express on Railway; holds all AI keys, verifies Supabase auth, enforces the treat wallet, meters usage and cost per request
- **Data:** Supabase (Postgres, Auth, Realtime) as the source of truth; a nightly job reprocesses transcripts to update each learner's weak areas and repetition schedule
- **AI:** a three-flow design (tutor reply in under 2 seconds, background analyst that extracts what the learner knows, nightly deep analysis) on OpenAI GPT models and Google Gemini via Vertex AI (speech, images, live voice calls)
- **Own GPU services on Modal:** self-hosted ACE-Step song generation and a FLUX LoRA trained on photos of Madrid the dog, so the mascot stays consistent in generated scenes
- **Delivery:** Fastlane pipeline to TestFlight and the App Store, listing in English and Ukrainian

## Traction

## Links

[professormadrid.com](https://professormadrid.com) · [App Store](https://apps.apple.com/app/id6782026883)
  `,
}
