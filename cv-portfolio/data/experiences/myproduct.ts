export const myproductExperience = {
  id: 'myproduct',
  slug: 'myproduct',
  title: 'Startup Founder',
  company: 'priroda.tech',
  startYear: 2025,
  endYear: null,
  duration: '2025 - now',
  color: '#10b981',
  logo: '/experienceicons/priroda.png',
  overview: '',
  
  description: [],

  achievements: [],

  detailedContent: `
## Overview

Priroda is flower-shop management software for independent florists in Spain and across Europe. I design, build and sell it on my own, starting in July 2025 from inside a real flower shop in Vigo.

It runs the shop's whole day from the iPad at the counter and from the web: stock and supplier deliveries, orders and deliveries, bouquet costing, invoices with VAT, customer records, team tasks and the daily cash close. It is not a marketplace and takes no commission on sales: one flat monthly subscription with a 14-day free trial.

## What is live today

- **iPad app on the App Store** with thermal receipt printing, plus a web app for the back office.
- **Self-serve onboarding:** a new shop signs up and gets its own space, with no manual deployment.
- **Paying customers in production**, including the Verano Prado flower studio in Vigo, which is featured as a public customer story on the site.
- **AI that does real work:** a supplier's delivery note is booked from one photo, and the shop can be run from ChatGPT or Claude through a connector with 81 actions and a confirmation step before critical changes.
- **Online store tied to the counter's stock**, with Stripe payments and zone-based delivery pricing.
- **Built for Europe:** the language, currency and tax rates are set per shop. The app speaks 5 languages and the site is published in 8.
- **Pricing:** Basic plan €24.99/month, Communications plan €49.50/month, free setup.

## How it is built

- **Backend:** Python + FastAPI on Railway, with Supabase (Postgres, auth, storage) after a migration away from Airtable.
- **Frontends:** React + Vite for the back office and the shop's online store, and a native iPad app for the counter.
- **AI:** OpenAI for document reading and flower recognition, and an MCP server that exposes the shop to ChatGPT and Claude.
- **Marketing site:** multilingual and SEO/LLM-ready (every page also exists as Markdown with an llms.txt index), with animated product films made in Remotion.
- **About 2,000 commits** since the first one in July 2025.

## What comes next

- VeriFactu certification ahead of Spain's 2027 deadline for e-invoicing at the counter.
- Growing from Spain into other European markets that the product already supports.

## Product site:

[priroda.tech](https://priroda.tech)
  `,

  resources: [
    {
      title: 'priroda.tech',
      url: 'https://priroda.tech',
    },
  ],
}
