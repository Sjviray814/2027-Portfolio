import { useEffect, useState } from 'react'
import './Navbar.css'

const LINKS = [
  { id: 'hero', label: 'Stephen Viray', isHome: true },
  { id: 'experience', label: 'Experience' },
  { id: 'featured-work', label: 'Projects' },
  { id: 'skills-software-development', label: 'Skills' },
  { id: 'contact-description', label: 'Contact' },
]

function Navbar() {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })

    const sections = LINKS.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )
    sections.forEach((section) => observer.observe(section))

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <nav className={`nav-container fixed top-0 w-full z-50 flex justify-center transition-all duration-300 ${scrolled ? 'nav-scrolled' : ''}`}>
      <div className="nav-inner flex items-center justify-between w-full max-w-[1280px] px-6 py-4">
        <a
          className="nav-name header text-lg font-semibold cursor-pointer"
          onClick={() => goTo('hero')}
        >
          SV
        </a>
        <div className="nav-links hidden md:flex items-center gap-8 mono text-xs tracking-widest uppercase">
          {LINKS.filter((l) => !l.isHome).map(({ id, label }) => (
            <a
              key={id}
              className={`nav-link cursor-pointer ${active === id ? 'nav-link-active' : ''}`}
              onClick={() => goTo(id)}
            >
              {label}
            </a>
          ))}
        </div>
        <button
          className="nav-cta mono text-xs uppercase tracking-widest"
          onClick={() =>
            window.open('https://drive.google.com/file/d/1HSepF0gjUDk1SZrFpR20IdZWTdNNxNJo/view?usp=sharing', '_blank')
          }
        >
          Resume
        </button>
      </div>
    </nav>
  )
}

export default Navbar
