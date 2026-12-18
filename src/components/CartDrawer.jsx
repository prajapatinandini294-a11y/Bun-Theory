import { AnimatePresence, motion } from 'framer-motion'
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { inr } from '../data.js'
import FoodPhoto from './FoodPhoto.jsx'
import Totals from './Summary.jsx'

export default function CartDrawer() {
  const { items, dispatch, open, setOpen } = useCart()
  const close = () => setOpen(false)
  const go = (hash) => { close(); window.location.hash = hash }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close} />
          <motion.aside className="drawer" role="dialog" aria-label="Shopping cart" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'tween', duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}>
            <div className="drawer-head"><h2>Your cart</h2><button onClick={close} aria-label="Close cart"><X size={22} /></button></div>

            {items.length === 0 ? (
              <div className="empty">
                <ShoppingBag size={40} /><h3>Your cart is empty</h3><p>Add a burger from the menu to get started.</p>
                <button className="btn btn-primary" onClick={() => go('order')}>ORDER NOW</button>
              </div>
            ) : (
              <>
                <ul className="lines">
                  {items.map((i) => (
                    <li key={i.id}>
                      <div className="thumb"><FoodPhoto item={i} /></div>
                      <div className="line-info">
                        <b>{i.name}</b>
                        <span>{inr(i.price)}</span>
                        <div className="qty">
                          <button onClick={() => dispatch({ type: 'dec', id: i.id })} aria-label="Decrease"><Minus size={14} /></button>
                          <em>{i.qty}</em>
                          <button onClick={() => dispatch({ type: 'inc', id: i.id })} aria-label="Increase"><Plus size={14} /></button>
                        </div>
                      </div>
                      <div className="line-right">
                        <b>{inr(i.price * i.qty)}</b>
                        <button onClick={() => dispatch({ type: 'remove', id: i.id })} aria-label={`Remove ${i.name}`}><Trash2 size={18} /></button>
                      </div>
                    </li>
                  ))}
                </ul>
                <Totals>
                  <button className="btn btn-primary btn-full" onClick={() => go('order/checkout')}>PROCEED TO CHECKOUT</button>
                </Totals>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}