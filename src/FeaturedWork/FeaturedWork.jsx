import './FeaturedWork.css'

const PROJECTS = [
  {
    title: 'ConcertList',
    year: '2026',
    tagline: 'A full-stack concert & rave tracking platform, live in production.',
    description:
      'Architected and launched a full-stack concert/rave tracking platform from scratch — Postgres schema, REST API, show logging, artist rankings, and social profile comparison. Drove a 20-person closed beta to 99%+ uptime and a 7.5+/10 satisfaction score. Secured a production Ticketmaster API integration behind a caching server-side proxy (40–60% hit rate, <2% error rate), growing the public launch to 100+ signups with 40–50% activation.',
    tech: ['Next.js', 'Supabase', 'PostgreSQL', 'Ticketmaster API'],
    link: null,
  },
  {
    title: 'Combinatorial Game Solver',
    year: '2026',
    tagline: 'An Information-Set MCTS engine for a hidden-information card game.',
    description:
      "Designed and implemented an Information-Set Monte Carlo Tree Search (ISMCTS) engine from scratch, then derived a closed-form formula for a decision's marginal value — showing identical moves varied over 5x by context. Optimized the engine's hot path for a 4–6x throughput gain, shipped a JS-ported inference engine as an interactive web app for live play, and validated 10+ heuristics via A/B self-play at up to 15,000 games.",
    tech: ['Python', 'ISMCTS', 'JavaScript'],
    link: null,
  },
]

function FeaturedWork() {
  return (
    <div id="featured-work" className="section-wrap flex flex-col items-center mt-10 mb-30">
      <div className="w-full flex flex-col items-start">
        <div className="section-eyebrow">Most recent</div>
        <div className="text font-bold text-4xl header mt-2">Featured Work</div>
        <hr className="border-[#2a2d30] w-full h-px mt-5" />
      </div>

      <div className="featured-grid w-full mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {PROJECTS.map(({ title, year, tagline, description, tech }) => (
          <div className="featured-card flex flex-col text-left" key={title}>
            <div className="flex items-baseline justify-between">
              <div className="text font-bold text-2xl header">{title}</div>
              <div className="mono text-xs" style={{ color: 'var(--muted)' }}>{year}</div>
            </div>
            <div className="text text-base mt-2" style={{ color: 'var(--accent)' }}>{tagline}</div>
            <div className="text text-sm mt-4" style={{ color: '#d8d6cc' }}>{description}</div>
            <div className="featured-tags mono flex flex-wrap gap-2 mt-5">
              {tech.map((t) => (
                <span key={t} className="featured-tag">{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default FeaturedWork
