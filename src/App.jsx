import './App.css'
import Navbar from './Navbar/Navbar.jsx'
import Hero from './hero/Hero.jsx'
import Experience from './Experience/Experience.jsx'
import FeaturedWork from './FeaturedWork/FeaturedWork.jsx'
import WebDesign from './web-design/web-design.jsx'
import Fintech from './fintech/fintech.jsx'
import DataScience from './data-science/data-science.jsx'
import Contact from './Contact/Contact.jsx';

function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <Experience />
      <FeaturedWork />
      <WebDesign />
      <Fintech />
      <DataScience />
      <Contact />
    </>
  )
}

export default App
