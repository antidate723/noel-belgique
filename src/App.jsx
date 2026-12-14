import { motion, useScroll, useSpring } from 'framer-motion'
import Snow from './components/Snow.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Intro from './components/Intro.jsx'
import Countdown from './components/Countdown.jsx'
import Timeline from './components/Timeline.jsx'
import Traditions from './components/Traditions.jsx'
import MapTour from './components/MapTour.jsx'
import Food from './components/Food.jsx'
import Markets from './components/Markets.jsx'
import Gift from './components/Gift.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Snow />
      <Navbar />
      <Hero />
      <Marquee />
      <main>
        <Intro />
        <Countdown />
        <Timeline />
        <Traditions />
        <MapTour />
        <Food />
        <Markets />
        <Gift />
      </main>
      <Footer />
    </>
  )
}
