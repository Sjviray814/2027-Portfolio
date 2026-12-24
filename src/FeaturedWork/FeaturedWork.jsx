import './FeaturedWork.css'

const PROJECTS = [
  {
    title: 'Vector Search Engine',
    year: '2026',
    tagline: 'An HNSW nearest-neighbor index in C++17, benchmarked against FAISS.',
    description:
      'Built an approximate nearest-neighbor index from scratch, with heuristic neighbor pruning, ARM NEON and AVX2 distance kernels, and pybind11 bindings that release the GIL for multithreaded search. On SIFT1M (1M vectors) it reaches 99% recall@10 at 15.8K queries per second, 11% faster than FAISS at the same settings. FAISS is still faster at low beam widths, which is the next thing to fix. CI runs on x86 and ARM.',
    tech: ['C++17', 'SIMD', 'Python', 'pybind11'],
    link: 'https://github.com/Sjviray814/vecsearch',
  },
  {
    title: 'Combinatorial Game Solver',
    year: '2026',
    tagline: 'Monte Carlo tree search for a hidden-information card game.',
    description:
      "A search engine for a two-player poker variant with hidden hands. It samples the cards it can't see, searches a tree for each sample, and combines the results. I derived a closed-form formula for a decision's marginal value, showing the same move can vary over 5x in worth by context, sped up the hot path 4–6x, and ported the engine to JavaScript for live play in the browser.",
    tech: ['Python', 'MCTS', 'JavaScript'],
    link: 'https://github.com/Sjviray814/Chinese-Poker-GTO',
  },
  {
    title: 'ConcertList',
    year: '2026',
    tagline: 'A full-stack concert & rave tracking platform, live in production.',
    description:
      'Architected and launched a full-stack concert/rave tracking platform from scratch — Postgres schema, REST API, show logging, artist rankings, and social profile comparison. Drove a 20-person closed beta to 99%+ uptime and a 7.5+/10 satisfaction score. Secured a production Ticketmaster API integration behind a caching server-side proxy (40–60% hit rate, <2% error rate), growing the public launch to 100+ signups with 40–50% activation.',
    tech: ['Next.js', 'Supabase', 'PostgreSQL', 'Ticketmaster API'],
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
        {PROJECTS.map(({ title, year, tagline, description, tech, link }) => (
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
            {link && (
              <a className="featured-link mono text-sm mt-5" href={link} target="_blank" rel="noreferrer">
                View the code
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default FeaturedWork
