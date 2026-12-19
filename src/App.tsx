import Header from './components/header/header'
import Hero from './components/hero/hero'
import About from './components/about/about'
import Projects from './components/projects/projects'
import Footer from './components/footer/footer'
import Contact from './components/contact/contact'
import { Analytics } from "@vercel/analytics/react"

function App() {
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <About />
        <Projects />
        <Contact />
        <Analytics/>
      </main>
      <Footer />
    </>
  )
}

export default App
