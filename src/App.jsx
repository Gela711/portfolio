import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Skills from './sections/Skills'
import Resume from './sections/Resume'
import Certificates from './sections/Certificates'
import Services from './sections/Services'
import Portfolio from './sections/Portfolio'
// import Blog from './sections/Blog'
import Contact from './sections/Contact'

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'light',
  )

  useEffect(() => {
    document.documentElement.className = theme
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="Gela__wraper">
      <Navbar onThemeChange={setTheme} />
      <main className="main">
        <Hero />
        <About />
        <Skills />
        <Resume />
        <Certificates />
        <Services />
        <Portfolio />
        {/* <Blog /> */}
        <Contact />
        <Footer />
      </main>
    </div>
  )
}

export default App
