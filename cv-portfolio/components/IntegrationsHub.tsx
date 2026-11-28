// Planhat in the centre, surrounded by the third-party tools whose integrations
// I support. Picked from the most frequent vendors in my investigations log.
// Inner ring = most frequent; outer ring offset by half a step.

const INNER = [
  { name: 'HubSpot', src: '/integrations/hubspot.svg' },
  { name: 'Salesforce', src: '/integrations/salesforce.svg' },
  { name: 'Snowflake', src: '/integrations/snowflake.svg' },
  { name: 'MCP', src: '/integrations/mcp-icon.svg' },
  { name: 'Amazon S3', src: '/integrations/s3.svg' },
  { name: 'Zendesk', src: '/integrations/zendesk.svg' },
  { name: 'BigQuery', src: '/integrations/bigquery.svg' },
  { name: 'Jira', src: '/integrations/jira.svg' },
]

const OUTER = [
  { name: 'Pendo', src: '/integrations/pendo.png' },
  { name: 'Intercom', src: '/integrations/intercom.svg' },
  { name: 'Slack', src: '/integrations/slack.svg' },
  { name: 'Microsoft Teams', src: '/integrations/teams.svg' },
  { name: 'Mixpanel', src: '/integrations/mixpanel.svg' },
  { name: 'Freshdesk', src: '/integrations/freshdesk.png' },
  { name: 'Segment', src: '/integrations/segment.svg' },
  { name: 'Gmail', src: '/integrations/gmail.svg' },
]

const R_INNER = 28
const R_OUTER = 42

type Node = { name: string; src: string; x: number; y: number; ring: 'inner' | 'outer' }

function place(list: { name: string; src: string }[], r: number, offsetDeg: number, ring: Node['ring']): Node[] {
  return list.map((item, i) => {
    const a = ((i * 360) / list.length + offsetDeg - 90) * (Math.PI / 180)
    return { ...item, x: 50 + r * Math.cos(a), y: 50 + r * Math.sin(a), ring }
  })
}

const NODES: Node[] = [
  ...place(INNER, R_INNER, 0, 'inner'),
  ...place(OUTER, R_OUTER, 22.5, 'outer'),
]

export default function IntegrationsHub() {
  return (
    <div className="relative mx-auto w-full" style={{ maxWidth: '620px', aspectRatio: '1 / 1' }}>
      <style>{`
        @keyframes ih-flow { to { stroke-dashoffset: -12; } }
        @keyframes ih-pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(14,165,233,0.35), 0 0 32px rgba(14,165,233,0.25); } 50% { box-shadow: 0 0 0 10px rgba(14,165,233,0), 0 0 48px rgba(14,165,233,0.35); } }
        .ih-line { stroke-dasharray: 1.2 2.8; animation: ih-flow 2.4s linear infinite; }
        .ih-tile { transition: transform .25s ease, box-shadow .25s ease; }
        .ih-tile:hover { transform: translate(-50%, -50%) scale(1.12) !important; box-shadow: 0 0 24px rgba(14,165,233,0.45); }
        .ih-label { display: none; }
        @media (min-width: 640px) { .ih-label { display: block; } }
        @media (prefers-reduced-motion: reduce) { .ih-line, .ih-hub { animation: none !important; } }
      `}</style>

      <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <circle cx="50" cy="50" r={R_INNER} fill="none" stroke="rgba(148,163,184,0.14)" strokeWidth="0.25" />
        <circle cx="50" cy="50" r={R_OUTER} fill="none" stroke="rgba(148,163,184,0.10)" strokeWidth="0.25" strokeDasharray="0.6 1.2" />
        {NODES.map((n, i) => (
          <line
            key={n.name}
            x1="50"
            y1="50"
            x2={n.x}
            y2={n.y}
            stroke={n.ring === 'inner' ? 'rgba(14,165,233,0.55)' : 'rgba(14,165,233,0.32)'}
            strokeWidth="0.3"
            className="ih-line"
            style={{ animationDelay: `${(i % 5) * -0.45}s` }}
          />
        ))}
      </svg>

      {/* Hub */}
      <div
        className="ih-hub absolute rounded-full overflow-hidden border border-sky-400/60"
        style={{
          left: '50%', top: '50%', width: '22%', height: '22%',
          transform: 'translate(-50%, -50%)',
          animation: 'ih-pulse 3s ease-in-out infinite',
        }}
      >
        <img src="/experienceicons/planhat.svg" alt="Planhat" className="w-full h-full block" />
      </div>

      {/* Tools */}
      {NODES.map((n) => (
        <div
          key={n.name}
          className="ih-tile absolute flex items-center justify-center rounded-xl bg-white"
          title={n.name}
          style={{
            left: `${n.x}%`, top: `${n.y}%`,
            width: n.ring === 'inner' ? '13%' : '11.5%',
            height: n.ring === 'inner' ? '13%' : '11.5%',
            padding: '1.6%',
            transform: 'translate(-50%, -50%)',
            boxShadow: '0 4px 18px rgba(0,0,0,0.45)',
          }}
        >
          <img src={n.src} alt={n.name} className="max-w-full max-h-full object-contain" loading="lazy" />
          <span
            className="ih-label absolute left-1/2 whitespace-nowrap text-neutral-400 font-light"
            style={{ top: '100%', marginTop: '6px', transform: 'translateX(-50%)', fontSize: '11px', letterSpacing: '0.02em' }}
          >
            {n.name}
          </span>
        </div>
      ))}
    </div>
  )
}
