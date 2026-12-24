import './Experience.css'

const ROLES = [
  {
    date: '2026',
    range: 'Aug — Now',
    company: 'Honeywell Aerospace',
    role: 'Software Engineering Technical Lead (Part-Time)',
    location: 'Atlanta, GA',
    bullets: [
      'Leading a 4-engineer team building an invoice validation platform for Honeywell Legal (FastAPI, React/TypeScript, PostgreSQL) that audits outside-counsel invoices against billing guidelines, rate cards, and budgets, with 5-role access control and an append-only audit log',
      'Architected a deterministic rules engine of 23 pure-function validators with versioned, immutable rulesets, so every finding is reproducible and traceable; backed by 320+ tests',
      'Built a hardened ingestion pipeline for Excel reports of up to 500K line items, with ZIP-bomb and macro rejection, AES-GCM encryption at rest, and on-prem pgvector search to flag near-duplicate time entries',
    ],
  },
  {
    date: '2026',
    range: 'May — Aug',
    company: 'IBM',
    role: 'Software Engineering Intern',
    location: 'Lowell, MA',
    bullets: [
      "Cut Kubernetes pod memory usage 65–70% at idle and under load on IBM's Inventory Visibility service by migrating a Java/WebSphere Liberty monorepo to GraalVM native image",
      'Built a custom Java tool that traverses class hierarchies to generate GraalVM reflection configs; with tracing agents, it resolved native-image initialization failures across 1,000+ classes',
      'Wrote or updated 400+ unit and integration tests for the migration, and scripted the adaptation of integration suites to native-image behavior',
    ],
  },
  {
    date: '2025',
    range: 'Aug — Dec',
    company: 'CodeMettle',
    role: 'Software Engineering Intern',
    location: 'Atlanta, GA',
    bullets: [
      'Shipped 5,000+ lines of Scala and TypeScript, improving broadcast/satellite system reliability and device connectivity speeds by 30%',
      'Cut application load times 25% by stress-testing architecture and optimizing React/MUI front-end and MongoDB queries',
    ],
  },
  {
    date: '2024',
    range: 'Jan — Jun',
    company: 'Carnegie Mellon University',
    role: 'Research Assistant',
    location: 'Remote',
    bullets: [
      'Parsed, cleaned, and visualized 500,000+ genealogical records to analyze linguistic patterns in surname origins',
      'Collaborated with a 6-person research group to train a model predicting surname geographic origin, improving accuracy 18%',
    ],
  },
  {
    date: '2023',
    range: 'Apr — Dec',
    company: 'Viral Marketer LLC',
    role: 'Software Engineering Intern (Team Lead)',
    location: 'Ramsey, NJ',
    bullets: [
      'Led a team building web automation with Python, Selenium, and REST APIs, cutting manual campaign work 40%',
      'Built responsive, SEO-optimized sites with React, Next.js, and Tailwind, lifting conversion rates 20%+',
    ],
  },
]

function Experience() {
  return (
    <div id="experience" className="section-wrap flex flex-col items-center mt-10 mb-30">
      <div className="w-full flex flex-col items-start">
        <div className="section-eyebrow">Where I've worked</div>
        <div className="text font-bold text-4xl header mt-2">Experience</div>
        <hr className="border-[#2a2d30] w-full h-px mt-5" />
      </div>

      <div className="timeline w-full mt-10 flex flex-col">
        {ROLES.map(({ date, range, company, role, location, bullets }) => (
          <div className="timeline-row grid" key={company}>
            <div className="timeline-date mono text-left">
              <div className="timeline-year">{date}</div>
              <div className="timeline-range text-xs">{range}</div>
            </div>
            <div className="timeline-content text-left">
              <div className="flex flex-wrap items-baseline gap-x-3">
                <span className="text font-bold text-xl">{company}</span>
                <span className="mono text-xs" style={{ color: 'var(--muted)' }}>{location}</span>
              </div>
              <div className="text text-base" style={{ color: 'var(--accent)' }}>{role}</div>
              <ul className="timeline-bullets text text-sm mt-3 flex flex-col gap-2">
                {bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Experience
