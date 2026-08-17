import './Contact.css'

import linkedinImage from '../assets/linkedin.svg';
import githubImage from '../assets/github.svg';
import emailImage from '../assets/email.svg';

function Contact() {

    return (
      <section className="section-wrap mx-auto max-sm:mt-25 mb-10" id="contact-description">
        <div className="flex flex-col items-center xl:items-start text-center xl:text-left">
          <div className="section-eyebrow">Let's talk</div>
          <div className="text-5xl md:text-7xl leading-snug tracking-wide mt-2 header">Contact Me</div>
        </div>

        <div className="contact-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-16 gap-6 pb-20" id="contact">

          <div
            className="contact-tile flex flex-col items-center text-center gap-4 border-2 rounded-xl p-6"
            id="github">
            <a className="logo" href="https://github.com/Sjviray814" target="_blank" rel="noreferrer">
              <img src={githubImage} className="w-16 h-16 filter invert" alt="GitHub" />
            </a>
            <a className="handle text-2xl p-0 hover:underline text font-bold" href="https://github.com/Sjviray814"
              target="_blank" rel="noreferrer">@Sjviray814</a>
          </div>

          <div
            className="contact-tile flex flex-col items-center text-center gap-4 border-2 rounded-xl p-6"
            id="linkedin">
            <a className="logo" href="https://www.linkedin.com/in/stephen-viray/" target="_blank" rel="noreferrer">
              <img src={linkedinImage} className="filter invert w-16 h-16" alt="LinkedIn" />
            </a>
            <a className="handle text-2xl p-0 hover:underline text font-bold" href="https://www.linkedin.com/in/stephen-viray/"
              target="_blank" rel="noreferrer">Stephen Viray</a>
          </div>

          <div
            className="contact-tile flex flex-col items-center text-center gap-4 border-2 rounded-xl p-6"
            id="email">
            <a className="logo" href="mailto:sviray814@gmail.com" target="_blank" rel="noreferrer">
              <img src={emailImage} className="filter invert w-16 h-16" alt="Email" />
            </a>
            <a className="handle text-xl p-0 hover:underline text font-bold break-all" href="mailto:sviray814@gmail.com"
              target="_blank" rel="noreferrer">sviray814@gmail.com</a>
          </div>

        </div>
      </section>
    )
  }

  export default Contact