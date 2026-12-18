import { useMemo, useState } from 'react'
import { Search, Minus, Plus, ShoppingBag, MapPin, Clock, ArrowLeft } from 'lucide-react'
import { MENU, CATEGORIES, inr } from '../data.js'
import { useCart } from '../context/CartContext.jsx'
import FoodPhoto from './FoodPhoto.jsx'
import Totals from './Summary.jsx'
import Checkout from './Checkout.jsx'
import Tracker from './Tracker.jsx'

const toCheckout = () => { window.location.hash = 'order/checkout' }

function VegDot({ veg }) {
  return <span className={'vd ' + (veg ? 'veg' : 'nonveg')} role="img" aria-label={veg ? 'Vegetarian' : 'Non-vegetarian'} />
}

// ADD button that turns into a - 1 + stepper once the item is in the cart.
function Stepper({ item, small }) {
  const { items, dispatch } = useCart()
  const qty = items.find((i) => i.id === item.id)?.qty || 0
  if (!qty) return <button className="add-btn" onClick={() => dispatch({ type: 'add', item })}>ADD</button>
  return (
    <div className={'stepper' + (small ? ' sm' : '')}>
      <button onClick={() => dispatch({ type: 'dec', id: item.id })} aria-label={`Remove one ${item.name}`}><Minus size={16} /></button>
      <b>{qty}</b>
      <button onClick={() => dispatch({ type: 'inc', id: item.id })} aria-label={`Add one ${item.name}`}><Plus size={16} /></button>
    </div>
  )
}

function CartPanel() {
  const { items } = useCart()
  const { total } = useCart()
  return (
    <aside className="cart-panel" aria-label="Your order">
      <h2>Your order</h2>
      {items.length === 0 ? (
        <div className="cp-empty"><ShoppingBag size={34} /><p>Your cart is empty.<br />Add something tasty.</p></div>
      ) : (
        <>
          <ul className="cp-list">
            {items.map((i) => (
              <li key={i.id}>
                <span className="cp-name">{i.name}</span>
                <Stepper item={i} small />
                <b>{inr(i.price * i.qty)}</b>
              </li>
            ))}
          </ul>
          <Totals>
            <button className="btn btn-primary btn-full" onClick={toCheckout}>CHECKOUT · {inr(total)}</button>
          </Totals>
        </>
      )}
    </aside>
  )
}

function OrderMenu() {
  const { count, total } = useCart()
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [vegOnly, setVegOnly] = useState(false)

  const list = useMemo(
    () => MENU.filter((m) =>
      (cat === 'All' || m.category === cat) &&
      (!vegOnly || m.veg) &&
      m.name.toLowerCase().includes(q.trim().toLowerCase())),
    [cat, q, vegOnly]
  )

  return (
    <section className="order">
      <div className="wrap">
        <button className="crumb" onClick={() => { window.location.hash = '' }}><ArrowLeft size={16} /> Back to home</button>
        <h1 className="h2">Order online</h1>
        <p className="muted order-meta"><MapPin size={16} /> Delivering to Connaught Place, New Delhi <Clock size={16} /> 30 to 40 min</p>

        <div className="order-grid">
          <div>
            <div className="toolbar">
              <label className="search">
                <Search size={18} />
                <input placeholder="Search burgers, fries…" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search the menu" />
              </label>
              <label className="veg-toggle">
                <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} />
                <span className="switch" /> Veg only
              </label>
            </div>
            <div className="chips" role="tablist" aria-label="Categories">
              {CATEGORIES.map((c) => (
                <button key={c} role="tab" aria-selected={cat === c} className={'tab' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>
              ))}
            </div>

            {list.length === 0 ? (
              <p className="muted" style={{ padding: '2rem 0' }}>Nothing matches your search. Try another word or clear the filters.</p>
            ) : (
              <ul className="items">
                {list.map((m) => (
                  <li className="item" key={m.id}>
                    <div className="item-text">
                      <VegDot veg={m.veg} />
                      {m.best && <span className="best">BESTSELLER</span>}
                      <h3>{m.name}</h3>
                      <b className="price">{inr(m.price)}</b>
                      <p>{m.desc}</p>
                    </div>
                    <div className="item-media">
                      <FoodPhoto item={m} />
                      <Stepper item={m} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <CartPanel />
        </div>
      </div>

      {count > 0 && (
        <button className="cart-bar" onClick={toCheckout}>
          <span>{count} item{count > 1 ? 's' : ''} · {inr(total)}</span><b>View cart →</b>
        </button>
      )}
    </section>
  )
}

export default function OrderPage({ sub }) {
  if (sub === 'checkout') return <Checkout />
  if (sub === 'track') return <Tracker />
  return <OrderMenu />
}