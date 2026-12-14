import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Offers from './components/Offers'
import TechnicalSkills from './components/TechnicalSkills'
import Services from './components/Services'
import Projects from './components/Projects'
import Internships from './components/Internships'
import Certificates from './components/Certificates'
import SoftSkills from './components/SoftSkills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import ScrollProgress from './components/ScrollProgress'
import TechMarquee from './components/TechMarquee'

function App() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <CommandPalette />
      <Navbar />
      <Hero />
      <About />
      <Offers />
      <TechMarquee />
      <TechnicalSkills />
      <Services />
      <Projects />
      <Internships />
      <Certificates />
      <SoftSkills />
      <Contact />
      <Footer />
    </>
  )
}

export default App
