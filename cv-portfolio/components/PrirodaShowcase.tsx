'use client'

import { useState } from 'react'

const BASE = '/projectscreens/priroda'
const VIDEO_BASE = 'https://drlqxppssuulcpgbphzp.supabase.co/storage/v1/object/public/site-media/video'

// Facts as published on priroda.tech
const FACTS = [
  { value: '€24.99', label: 'per month, flat' },
  { value: '0%', label: 'commission on sales' },
  { value: '14 days', label: 'free trial, no card' },
  { value: 'iPad + web', label: 'one shop, every device' },
]

// 5-frame sprite strips from the priroda.tech feature grid (frame = 480px wide)
const FEATURES = [
  { file: 'stock', label: 'Live stock', h: 495 },
  { file: 'arrangements', label: 'Flower arrangements', h: 343 },
  { file: 'ai', label: 'AI assistant for florists', h: 455 },
  { file: 'pos', label: 'POS', h: 376 },
  { file: 'messages', label: 'WhatsApp · SMS · Instagram', h: 352 },
  { file: 'invoices', label: 'Invoices and taxes', h: 360 },
  { file: 'delivery', label: 'Delivery', h: 372 },
  { file: 'portal', label: 'Client portal', h: 448 },
]

const STORIES = [
  { file: 'pedido-albaran', title: 'Delivery Day', duration: '0:45' },
  { file: 'gestor-iva', title: 'The Accountant', duration: '0:38' },
  { file: 'vacaciones-tareas', title: 'The Holiday', duration: '0:57' },
  { file: 'algo-bonito', title: 'Something nice', duration: '0:57' },
  { file: 'zonas-de-reparto', title: 'Delivery Zones', duration: '0:10' },
]

function StoryCard({ file, title, duration }: (typeof STORIES)[number]) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="flex flex-col gap-2">
      <div className="relative aspect-[9/16] rounded-sm overflow-hidden bg-neutral-900 border border-neutral-800/60">
        {playing ? (
          <video
            src={`${VIDEO_BASE}/${file}.en.mp4`}
            poster={`${BASE}/stories/${file}.jpg`}
            controls
            autoPlay
            playsInline
            className="w-full h-full object-cover bg-black"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play: Vera the Florist — ${title}`}
            className="group absolute inset-0 w-full h-full"
          >
            <img
              src={`${BASE}/stories/${file}.jpg`}
              alt=""
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="w-11 h-11 rounded-full bg-black/60 border border-neutral-500/60 flex items-center justify-center text-neutral-100 text-sm group-hover:border-yellow-300/70 transition-colors">
                ▶
              </span>
            </span>
            <span className="absolute bottom-1.5 right-2 text-[11px] text-neutral-200 bg-black/50 ps-badge rounded-sm">
              {duration}
            </span>
          </button>
        )}
      </div>
      <figcaption className="text-xs text-neutral-400 font-light leading-snug">{title}</figcaption>
    </figure>
  )
}

export default function PrirodaShowcase() {
  return (
    <div className="ps-root">
      <style>{`
        .priroda-sprite {
          background-size: 500% 100%;
          background-position: 0% 0;
          background-repeat: no-repeat;
        }
        .priroda-tile:hover .priroda-sprite {
          animation: priroda-frames 1.1s steps(4) infinite alternate;
        }
        @keyframes priroda-frames {
          from { background-position: 0% 0; }
          to { background-position: 100% 0; }
        }
        .ps-root { margin: 4rem 0; display: flex; flex-direction: column; gap: 4rem; }
        .ps-h2 { margin-bottom: 1.5rem; }
        .ps-h2-tight { margin-bottom: 0.5rem; }
        .ps-sub { margin-bottom: 1.5rem; }
        .ps-facts { margin-top: 1.5rem; }
        .ps-fact { padding: 1rem; }
        .ps-fact-label { margin-top: 0.25rem; }
        .ps-tile { padding: 0.75rem; }
        .ps-tile-label { margin-top: 0.75rem; }
        .ps-badge { padding: 0 0.375rem; }
        @media (prefers-reduced-motion: reduce) {
          .priroda-tile:hover .priroda-sprite { animation: none; }
        }
      `}</style>

      {/* Main intro video — same one as the priroda.tech home page */}
      <section>
        <h2 className="text-2xl font-light text-neutral-200 ps-h2">Meet Priroda</h2>
        <div className="aspect-video rounded-sm overflow-hidden bg-black border border-neutral-800/50">
          <video
            controls
            playsInline
            preload="none"
            poster={`${BASE}/intro-poster.jpg`}
            className="w-full h-full"
            aria-label="Meet Priroda"
          >
            <source src={`${VIDEO_BASE}/priroda-intro.en.mp4`} type="video/mp4" />
            <track kind="subtitles" src={`${BASE}/intro.en.vtt`} srcLang="en" label="English" />
          </video>
        </div>

        <div className="ps-facts grid grid-cols-2 md:grid-cols-4 border border-neutral-800/60 rounded-sm divide-neutral-800/60 divide-y md:divide-y-0 md:divide-x">
          {FACTS.map((f, i) => (
            <div
              key={f.label}
              className={`ps-fact ${i % 2 === 1 ? 'border-l border-neutral-800/60 md:border-l-0' : ''}`}
            >
              <div className="text-xl md:text-2xl font-light text-neutral-100">{f.value}</div>
              <div className="text-xs text-neutral-500 ps-fact-label">{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature grid — illustrations from priroda.tech, animate on hover */}
      <section>
        <h2 className="text-2xl font-light text-neutral-200 ps-h2">What it runs for a flower shop</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {FEATURES.map((f) => (
            <div
              key={f.file}
              className="priroda-tile rounded-sm border border-neutral-800/60 bg-neutral-100/[0.03] hover:border-neutral-600/70 transition-colors ps-tile flex flex-col"
            >
              <div className="aspect-square flex items-end justify-center">
                <div
                  className="priroda-sprite w-full"
                  style={{
                    aspectRatio: `480 / ${f.h}`,
                    backgroundImage: `url(${BASE}/features/${f.file}.webp)`,
                  }}
                  role="img"
                  aria-label={f.label}
                />
              </div>
              <div className="ps-tile-label text-sm text-neutral-300 font-light">{f.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Short story videos from the site */}
      <section>
        <h2 className="text-2xl font-light text-neutral-200 ps-h2-tight">Use cases for Vera, the florist</h2>
        <p className="text-sm text-neutral-500 font-light ps-sub">Short animated stories made for the product site.</p>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {STORIES.map((s) => (
            <StoryCard key={s.file} {...s} />
          ))}
        </div>
      </section>

      <section className="flex flex-wrap items-center gap-5">
        <a
          href="https://apps.apple.com/app/priroda-flower-shop-erp/id6789820557"
          target="_blank"
          rel="noopener noreferrer"
          className="opacity-90 hover:opacity-100 transition-opacity"
        >
          <img src={`${BASE}/app-store.svg`} alt="Download on the App Store" className="h-11 w-auto" />
        </a>
        <a
          href="https://priroda.tech"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-neutral-300 hover:text-neutral-100 font-light transition-colors"
        >
          <img src={`${BASE}/daisy.webp`} alt="" className="h-6 w-6" />
          priroda.tech →
        </a>
      </section>
    </div>
  )
}
