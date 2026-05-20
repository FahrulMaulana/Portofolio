import './App.css'
import Navbar from '@/components/sections/Navbar'
import Hero from '@/components/sections/Hero'
import Marquee from '@/components/sections/Marquee'
import Skills from '@/components/sections/Skills'
import Projects from '@/components/sections/Projects'
import Experience from '@/components/sections/Experience'
import Services from '@/components/sections/Services'
import Process from '@/components/sections/Process'
import Testimonials from '@/components/sections/Testimonials'
import Clients from '@/components/sections/Clients'
import Blog from '@/components/sections/Blog'
import CTA from '@/components/sections/CTA'
import Footer from '@/components/sections/Footer'

function App() {
  return (
    <div className="portfolio-shell">
      <Navbar />
      <Hero />
      <Marquee />
      <Skills />
      <Projects />
      <Experience />
      <Services />
      <Process />
      {/* <Testimonials />
      <Clients />
      <Blog /> */}
      <CTA />
      <Footer />
    </div>
  )
}

export default App