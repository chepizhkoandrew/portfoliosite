// App Store badge + website button for the Professor Madrid page,
// matching the Priroda showcase links.
export default function ProfessorMadridLinks() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <a
        href="https://apps.apple.com/app/id6782026883"
        target="_blank"
        rel="noopener noreferrer"
        className="opacity-90 hover:opacity-100 transition-opacity"
      >
        <img src="/projectscreens/priroda/app-store.svg" alt="Download on the App Store" className="h-12 w-auto" />
      </a>
      <a
        href="https://professormadrid.com"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-3 h-12 rounded-lg border border-neutral-700 hover:border-amber-300/70 bg-neutral-900/60 text-neutral-200 hover:text-neutral-50 font-light transition-colors"
        style={{ paddingLeft: '10px', paddingRight: '18px' }}
      >
        <img src="/experienceicons/professormadrid.png" alt="" className="h-8 w-8 rounded-md" />
        professormadrid.com →
      </a>
    </div>
  )
}
