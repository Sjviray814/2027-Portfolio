import './web-design.css'
import Accordion from '../Accordion/Accordion.jsx'
import Project from '../Project/Project.jsx';

import districtImage from '../assets/district-insights.png';
import lastnamleImage from '../assets/lastnamle.png';
import scraperImage from '../assets/scraper.png';

function WebDesign() {

  const accordionData = [
    {
      title: 'Experience',
      content: `I have experience across the stack — leading a Georgia Tech capstone team building an NLP contract-risk pipeline with Honeywell Aerospace, GraalVM/Kubernetes infrastructure work at IBM, Scala/TypeScript feature development at CodeMettle, and leading a software team at Viral Marketer LLC building and upgrading client-facing web tools. I focus on performance, clean architecture, and shipping things that hold up in production.`
    },
    {
      title: 'Skills & Technologies',
      content: `I work in Java, Python, C/C++, SQL (Postgres), JavaScript, TypeScript, Scala, and HTML/CSS. On the framework side I use React, Next.js, Node.js, Spring Boot, Django, Flask, TensorFlow, JAX, Tailwind CSS, and Pandas, and I deploy and operate with Docker, Kubernetes, Jenkins, Git, AWS, Linux, MongoDB, and Tableau.`
    },
    {
      title: 'Awards',
      content: `Solo winner of the Congressional App Challenge for NY-18 for my work on DistrictInsights. I'm also a $50,000 Angeles T. Arredondo STEM Scholarship recipient, a Hispanic Heritage Scholar, and my high school's valedictorian.`
    },
    {
      title: 'Future Goals',
      content: `I aim to expand my expertise in full-stack development by building scalable web applications and mastering cloud technologies. I also plan to contribute to open-source projects and enhance my skills in AI-powered software solutions.`
    }
  ];

    return (
      <>
      <div id="skills-software-development" className="design-container section-wrap flex flex-col gap-x-10 ml-0 mt-30 mb-30">

        <div className="design-title flex items-start flex-col">
          <div className='section-eyebrow mb-2'>Skill 01</div>
          <div className='text font-bold text-4xl header'>Software Development</div>
          <hr className='w-[100%] h-px mt-5' style={{ borderColor: 'var(--border)' }}></hr>
          
        </div>

      <div className="design-content grid grid-cols-1 md:grid-cols-2 mt-3 gap-10">
          <div className="left-design md:text-left text-center flex flex-col gap-3 w-full max-md:place-self-center">
            <div className='font-semibold text-xl'>
              Whether it's Web Design, Fullstack Development, UI/UX, or Mobile App Creation, I strive to create seamless, efficient, and scalable digital technologies with practical applications.
            </div>
            
            <div className='font-semibold text-xl gap-2 whitespace-nowrap'>
              See all of my&nbsp;
              <a href="https://github.com/Sjviray814" target='blank()' className="gap-1 underline cursor-pointer">
                <br className='lg:hidden'></br>Software Development Projects
              </a>
          </div>
        </div>

        
        <div className="right-design hidden md:block">
          <div className="accordion flex flex-col gap-3 font-semibold text-xl">
            {accordionData.map(({ title, content }) => (
              <Accordion title={title} content={content}/>
            ))}
          </div>
        </div>
      </div>
      <div className="design-project-title text-center md:text-left mt-15 text text-2xl font-semibold">My most recent works</div>
      
      <div className="design-projects mt-5 grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 overflow-auto min-h-[350px]">
            
            <Project title={'DistrictInsights'} content={`DistrictInsights is a web app built with the Mapbox and Plotly libraries that delivers essential voting data for congressional districts. 
                Designed to educate and empower citizens nationwide, it offers clear, interactive insights to help voters make informed decisions.`} year={'2025'} technologies={['HTML', 'CSS', 'JavaScript', 'Python', 'Pandas', 'Mapbox', 'Plotly']} 
                link='https://congressional-app-challenge.vercel.app/' image={districtImage}/>

            <Project title={'Lastnamle'} content={`Lastnamle is an engaging web application built using JavaScript.  It is a wordle variation meant to help  anyone interested in genealogy or world cultures learn and understand the region of origin of over 10,000 surnames, promoting 
            cultural awareness and curiosity. `} year={'2025'} technologies={['HTML', 'CSS', 'JavaScript', 'Python', 'Pandas']} 
                link='https://lastnamle.vercel.app/' image={lastnamleImage}/>

            <Project title={'College Web Scraper'} content={`This College Web Scraper is a React application powered by a Python web scraper that aggregates data from multiple websites listing the top 100 computer science universities. By consolidating this information into a single, user-friendly platform, the app helps students easily compare and explore leading CS programs, streamlining their college research and decision-making process.`} year={'2025'} technologies={['Python', 'React', 'CSS']} 
                link='https://college-scraper-website.vercel.app/' image={scraperImage}/>
      </div>

    </div>
        
      </>
    )
  }
  
  export default WebDesign


