import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useEffect(() => {
    // Initialize smooth scrolling and animations
    gsap.set("body", { overflow: "hidden" })
    
    gsap.to("body", {
      overflow: "auto",
      delay: 2,
      duration: 0.1
    })

    // Page load animation
    const tl = gsap.timeline()
    tl.from(".page-loader", {
      opacity: 0,
      duration: 0.5
    })
    .to(".page-loader", {
      opacity: 0,
      duration: 0.5,
      delay: 1.5
    })
    .set(".page-loader", {
      display: "none"
    })

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  return (
    <div className="relative">
      {/* Page Loader */}
      <div className="page-loader fixed inset-0 bg-black z-50 flex items-center justify-center">
        <div className="text-white text-2xl font-bold">
          <span className="text-purple-500">Welcome to our Portfolio</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-black text-white">
        <Header />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </div>
  )
}

export default App