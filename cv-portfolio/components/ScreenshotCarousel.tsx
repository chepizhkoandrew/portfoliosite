'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

type Shot = { src: string; alt: string }

// Phone-style screenshot carousel: crossfades, arrows, dots, swipe, auto-advance.
export default function ScreenshotCarousel({
  shots,
  interval = 4500,
  aspect = '461 / 1000',
}: {
  shots: Shot[]
  interval?: number
  aspect?: string
}) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef<number | null>(null)
  const count = shots.length

  const go = useCallback((next: number) => setIndex(((next % count) + count) % count), [count])

  useEffect(() => {
    if (paused || count < 2) return
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setIndex((i) => (i + 1) % count), interval)
    return () => clearInterval(id)
  }, [paused, count, interval])

  if (!count) return null

  return (
    <figure
      className="flex flex-col items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="App screenshots"
    >
      <div
        className="relative w-full overflow-hidden bg-neutral-950 border border-neutral-700/70 shadow-[0_0_40px_rgba(251,191,36,0.08)]"
        style={{ aspectRatio: aspect, borderRadius: '28px' }}
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX
          setPaused(true)
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return
          const dx = e.changedTouches[0].clientX - touchX.current
          if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1))
          touchX.current = null
        }}
      >
        {shots.map((s, i) => (
          <img
            key={s.src}
            src={s.src}
            alt={s.alt}
            loading={i === 0 ? 'eager' : 'lazy'}
            aria-hidden={i !== index}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
            style={{ opacity: i === index ? 1 : 0 }}
          />
        ))}

        <button
          type="button"
          onClick={() => go(index - 1)}
          aria-label="Previous screenshot"
          className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 border border-neutral-600/60 text-neutral-100 text-sm hover:border-amber-300/70 transition-colors flex items-center justify-center"
        >
          ‹
        </button>
        <button
          type="button"
          onClick={() => go(index + 1)}
          aria-label="Next screenshot"
          className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 border border-neutral-600/60 text-neutral-100 text-sm hover:border-amber-300/70 transition-colors flex items-center justify-center"
        >
          ›
        </button>
      </div>

      <div className="flex gap-1.5" style={{ marginTop: '14px' }}>
        {shots.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show screenshot ${i + 1}`}
            aria-current={i === index}
            className={`h-1.5 rounded-full transition-all ${i === index ? 'w-5 bg-amber-300/90' : 'w-1.5 bg-neutral-600 hover:bg-neutral-400'}`}
          />
        ))}
      </div>

      <figcaption
        className="text-xs text-neutral-400 font-light text-center leading-snug"
        style={{ marginTop: '10px', minHeight: '2.5em' }}
        aria-live="polite"
      >
        {shots[index].alt}
      </figcaption>
    </figure>
  )
}
