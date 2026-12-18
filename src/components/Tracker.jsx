import { useEffect, useState } from 'react'
import { Check, ChefHat, Bike, PackageCheck, ShoppingBag } from 'lucide-react'
import { inr } from '../data.js'

// "at" is seconds after placing the order. Short on purpose so you can see it work in a demo.
const STEPS = [
  { icon: Check, title: 'Order confirmed', text: 'We have received your order.', at: 0 },
  { icon: ChefHat, title: 'Preparing', text: 'Your burgers are on the griddle.', at: 8 },
  { icon: Bike, title: 'Out for delivery', text: 'Your rider is on the way.', at: 20 },
  { icon: PackageCheck, title: 'Delivered', text: 'Enjoy your meal!', at: 40 },
]

const load = () => {
  try { return JSON.parse(localStorage.getItem('bun-theory-order')) } catch { return null }
}

export default function Tracker() {
  const [order] = useState(load)
  const [now, setNow] = useState(Date.now())

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])

  if (!order) {
    return (
      <section className="order">
        <div className="wrap">
          <div className="cp-empty">
            <ShoppingBag size={40} /><h2>No recent order</h2><p>Place an order and you can follow it here.</p>
            <button className="btn btn-primary" onClick={() => { window.location.hash = 'order' }}>BROWSE MENU</button>
          </div>
        </div>
      </section>
    )
  }

  const secs = (now - order.placedAt) / 1000
  let current = 0
  STEPS.forEach((s, i) => { if (secs >= s.at) current = i })

  return (
    <section className="order">
      <div className="wrap track">
        <h1 className="h2">{current === 3 ? 'Delivered!' : 'Order placed!'}</h1>
        <p className="lead">Thank you, {order.name}. Order <b>{order.id}</b> · {inr(order.total)} · {order.how}.</p>

        <ol className="steps">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className={'step' + (i <= current ? ' done' : '') + (i === current ? ' now' : '')}>
              <span className="ic"><Icon size={22} /></span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>

        <div className="co-card">
          <h2>Order details</h2>
          <ul className="co-sum">
            {order.items.map((i) => (
              <li key={i.id}><span>{i.qty} × {i.name}</span><span>{inr(i.price * i.qty)}</span></li>
            ))}
          </ul>
          <p className="muted">Delivering to: {order.address}</p>
          {order.paymentId && <p className="muted">Payment id: {order.paymentId}</p>}
        </div>

        <p className="muted">Demo: the status moves every few seconds so you can see it work. A real kitchen would send live updates.</p>
        <div className="btn-row">
          <button className="btn btn-primary" onClick={() => { window.location.hash = 'order' }}>ORDER AGAIN</button>
          <button className="btn btn-ghost" onClick={() => { window.location.hash = '' }}>BACK TO HOME</button>
        </div>
      </div>
    </section>
  )
}