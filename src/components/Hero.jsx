import { Component, Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play, Crown, Mouse } from 'lucide-react'
import FoodArt from './FoodArt.jsx'

const Burger3D = lazy(() => import('./Burger3D.jsx'))

// If WebGL is unavailable, show a polished illustration instead of an empty canvas.
class Safe extends Component {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  render() {
    return this.state.failed
      ? <div className="hero-fallback"><FoodArt patties={2} cheese /></div>
      : this.props.children
  }
}

const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

export default function Hero({ ready }) {
  const show = ready ? 'show' : 'hide'
  const line = {
    hide: { y: '115%' },
    show: (i) => ({ y: 0, transition: { delay: 0.1 + i * 0.14, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } }),
  }
  return (
    <section id="home" className="hero">
      <div className="hero-canvas">
        <Safe>
          <Suspense fallback={<div className="hero-fallback"><FoodArt patties={2} cheese /></div>}>
            <Burger3D ready={ready} />
          </Suspense>
        </Safe>
      </div>

      <div className="hero-copy">
        <motion.p className="tagline" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 0.1 }}>
          Not Just a Burger. It&rsquo;s an <b>Experience.</b>
        </motion.p>
        <h1 aria-label="Bite into the extraordinary.">
          <span className="mask"><motion.span custom={0} variants={line} initial="hide" animate={show}>BITE INTO THE</motion.span></span>
          <span className="mask accent"><motion.span custom={1} variants={line} initial="hide" animate={show}>EXTRAORDINARY.</motion.span></span>
        </h1>
        <svg className="swoosh" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
          <motion.path d="M5 12 C 90 3, 210 18, 395 6" fill="none" stroke="#e8731a" strokeWidth="5" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: ready ? 1 : 0 }} transition={{ delay: 0.9, duration: 0.8 }} />
        </svg>
        <motion.p className="sub" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 0.7 }}>
          Premium burgers. Bold flavours.<br />Unforgettable bites.
        </motion.p>
        <motion.div className="btn-row" initial={{ opacity: 0 }} animate={{ opacity: ready ? 1 : 0 }} transition={{ delay: 0.9 }}>
          <button className="btn btn-primary" onClick={() => go('menu')}>Explore Menu <ArrowRight size={18} /></button>
          <button className="btn btn-ghost" onClick={() => go('story')}><Play size={16} fill="currentColor" /> Watch Story</button>
        </motion.div>
      </div>

      <div className="premium" aria-hidden="true">
        <svg viewBox="0 0 120 120">
          <defs><path id="ring" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" /></defs>
          <text><textPath href="#ring" textLength="284" lengthAdjust="spacing">PREMIUM QUALITY ★ PREMIUM QUALITY ★</textPath></text>
        </svg>
        <Crown size={30} />
      </div>

      <div className="scroll-ind" aria-hidden="true"><Mouse size={26} /><span>Scroll Down</span><i /></div>
    </section>
  )
}