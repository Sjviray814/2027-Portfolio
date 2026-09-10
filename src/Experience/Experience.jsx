import './Experience.css'

const ROLES = [
  {
    date: '2026',
    range: 'Aug — Dec',
    company: 'Honeywell Aerospace',
    role: 'Software Engineering Technical Lead — Georgia Tech Capstone',
    location: 'Atlanta, GA',
    bullets: [
      'Leading a student engineering team building a clause-risk classification pipeline with transformer-based embeddings and fine-tuned semantic similarity scoring, hitting 90%+ F1 across 10+ contracts',
      'Engineered an NER-based extraction pipeline for liability, indemnification, and payment terms, cutting average contract review from 6 hours to under 2 (65%+ reduction) across a 50-contract pilot with Honeywell legal',
      'Designed a historical-deal benchmarking layer that scores new contracts against precedent, surfacing 15+ high-risk clauses across a 100-contract pilot',
    ],
  },
  {
    date: '2026',
    range: 'May — Aug',
    company: 'IBM',
    role: 'Software Engineering Intern',
    location: 'Lowell, MA',
    bullets: [
      'Cut Kubernetes pod memory usage 65–70% at idle and under load via GraalVM AOT compilation and multi-stage Docker builds across a Java/WebSphere Liberty monorepo',
      'Resolved native-image reflection and class-initialization failures across 10+ libraries, enabling native binary compilation for high-throughput inventory services',
      'Architected KEDA/HPA autoscaling policies in production, cutting compute costs 30% while sustaining stability through 10x traffic spikes',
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
