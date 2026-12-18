import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Loader from './components/Loader.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Menu from './components/Menu.jsx'
import BurgerBuilder from './components/BurgerBuilder.jsx'
import Story from './components/Story.jsx'
import Testimonials from './components/Testimonials.jsx'
import OrderPage from './components/OrderPage.jsx'
import CartDrawer from './components/CartDrawer.jsx'
import Footer from './components/Footer.jsx'
import { route } from './nav.js'

export default function App() {
  const [loading, setLoading] = useState(true)
  const [r, setR] = useState(route())

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const onHash = () => { setR(route()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <>
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>
      <Navbar />
      <main>
        {r.page === 'order' ? (
          <OrderPage sub={r.sub} />
        ) : (
          <>
            <Hero ready={!loading} />
            <Menu />
            <BurgerBuilder />
            <Story />
            <Testimonials />
          </>
        )}
      </main>
      <Footer />
      <CartDrawer />
    </>
  )
}