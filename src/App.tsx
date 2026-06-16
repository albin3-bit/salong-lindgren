import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Treatments } from './components/Treatments'
import { Gallery } from './components/Gallery'
import { Philosophy } from './components/Philosophy'
import { Team } from './components/Team'
import { Reviews } from './components/Reviews'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Treatments />
        <Gallery />
        <Philosophy />
        <Team />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
