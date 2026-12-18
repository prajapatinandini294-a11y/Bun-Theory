import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu as MenuIcon, X, ArrowRight } from 'lucide-react'
import { NAV } from '../data.js'
import { useCart } from '../context/CartContext.jsx'
import { goTo } from '../nav.js'

export default function Navbar() {
  const { count, setOpen } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  const go = (id) => {
    setMobile(false)
    goTo(id)
  }
  const order = () => {
    setMobile(false)
    window.location.hash = 'order'
  }

  return (
    <motion.header
      className={'nav' + (scrolled ? ' nav-solid' : '')}
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.3, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <button className="logo" onClick={() => go('home')} aria-label="BUN THEORY home">
        <svg width="44" height="38" viewBox="0 0 44 38" fill="none" stroke="#e8731a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 16 C6 6 14 3 22 3 s16 3 16 13z" />
          <path d="M4 22 h36" />
          <path d="M6 27 q4 4 8 0 t8 0 t8 0 t8 0" />
          <path d="M6 32 h32 a3 3 0 0 1 -3 4 h-26 a3 3 0 0 1 -3 -4z" />
        </svg>
        <span><i>BUN</i><i>THEORY</i></span>
      </button>
      <nav className="nav-links" aria-label="Main">
        {NAV.map((n) => (
          <button key={n.id} onClick={() => go(n.id)}>{n.label}</button>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="cart-btn" onClick={() => setOpen(true)} aria-label={`Open cart, ${count} items`}>
          <ShoppingBag size={22} />
          {count > 0 && <span className="badge">{count}</span>}
        </button>
        <button className="btn btn-primary nav-order" onClick={order}>Order Now <ArrowRight size={16} /></button>
        <button className="burger-btn" onClick={() => setMobile((m) => !m)} aria-label="Toggle menu">
          {mobile ? <X size={24} /> : <MenuIcon size={24} />}
        </button>
      </div>
      <AnimatePresence>
        {mobile && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            {NAV.map((n) => (
              <button key={n.id} onClick={() => go(n.id)}>{n.label}</button>
            ))}
            <button className="mobile-order" onClick={order}>Order Now</button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}