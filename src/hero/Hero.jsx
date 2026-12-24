import './Hero.css'

const METRICS = [
  { value: '99%', label: 'recall@10 on SIFT1M' },
  { value: '65–70%', label: 'k8s memory cut' },
  { value: '320+', label: 'tests on the rules engine' },
  { value: '4–6×', label: 'solver throughput gain' },
]

function Hero() {
  return (
    <div id="hero" className="hero-container flex flex-col gap-y-10 w-full items-center">
      <div className="hero-inner flex flex-col gap-y-8 items-center">
        <div className="mono text-sm tracking-widest uppercase" style={{ color: 'var(--accent)' }}>
          Stephen Viray / Software Engineer
        </div>

        <div className="text-[#f5f6f0] text-5xl md:text-7xl header leading-tight">
          I build systems<br className="hidden md:block" /> that hold up under load.
        </div>

        <div className="text-[#d8d6cc] text-xl md:text-2xl text max-w-3xl">
          CS + AI student at <span style={{ color: 'var(--accent)' }}>Georgia Tech</span> (May 2027), currently technical
          lead on a <span style={{ color: 'var(--accent)' }}>Honeywell Aerospace</span> project and most recently
          a Software Engineering Intern at <span style={{ color: 'var(--accent)' }}>IBM</span>. I like building things
          that work well under the hood, and I'm always looking for the next interesting problem to dig into.
        </div>

        <div className="button-container flex flex-row justify-center flex-wrap">
          <button
            className="resume-button"
            role="button"
            onClick={() =>
              window.open('/Stephen_Viray_Resume.pdf', '_blank')
            }
          >
            My Resume
          </button>
          <button
            className="resume-button resume-button-secondary"
            role="button"
            onClick={() => document.getElementById('contact-description').scrollIntoView({ behavior: 'smooth' })}
          >
            Contact Me
          </button>
        </div>

        <div className="metrics-strip mono grid grid-cols-2 md:grid-cols-4 gap-px mt-6">
          {METRICS.map(({ value, label }) => (
            <div key={label} className="metrics-cell flex flex-col items-center py-4 px-3">
              <div className="metrics-value text-xl md:text-2xl font-medium">{value}</div>
              <div className="metrics-label text-[0.65rem] tracking-widest uppercase mt-1">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Hero
