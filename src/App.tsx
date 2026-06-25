import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Experience from './components/Experience'
import HowToOrder from './components/HowToOrder'
import Location from './components/Location'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Menu />
        <Experience />
        <HowToOrder />
        <Location />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
