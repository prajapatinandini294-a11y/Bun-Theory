import { useState } from 'react'
import { ArrowLeft, CreditCard, Banknote, Lock, ShoppingBag } from 'lucide-react'
import { useCart } from '../context/CartContext.jsx'
import { inr } from '../data.js'
import Totals from './Summary.jsx'

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

function loadRazorpay() {
  return new Promise((resolve, reject) => {
    if (window.Razorpay) return resolve()
    const s = document.createElement('script')
    s.src = 'https://checkout.razorpay.com/v1/checkout.js'
    s.onload = resolve
    s.onerror = reject
    document.body.appendChild(s)
  })
}

export default function Checkout() {
  const { items, dispatch, total } = useCart()
  const [form, setForm] = useState({ name: '', phone: '', address: '', landmark: '' })
  const [method, setMethod] = useState('online')
  const [errors, setErrors] = useState({})
  const [payError, setPayError] = useState('')
  const [busy, setBusy] = useState(false)
  const key = import.meta.env.VITE_RAZORPAY_KEY_ID

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const back = () => { window.location.hash = 'order' }

  if (items.length === 0) {
    return (
      <section className="order">
        <div className="wrap">
          <div className="cp-empty">
            <ShoppingBag size={40} /><h2>Your cart is empty</h2><p>Add a burger first, then come back to checkout.</p>
            <button className="btn btn-primary" onClick={back}>BROWSE MENU</button>
          </div>
        </div>
      </section>
    )
  }

  const validate = () => {
    const e = {}
    if (form.name.trim().length < 2) e.name = 'Enter your name'
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) e.phone = 'Enter a valid 10-digit mobile number'
    if (form.address.trim().length < 10) e.address = 'Enter your full delivery address'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const finish = (orderId, how, paymentId) => {
    const order = { id: orderId, how, paymentId, name: form.name.trim(), phone: form.phone.trim(), address: form.address.trim(), items, total, placedAt: Date.now() }
    try { localStorage.setItem('bun-theory-order', JSON.stringify(order)) } catch { /* storage unavailable */ }
    dispatch({ type: 'clear' })
    window.location.hash = 'order/track'
  }

  const placeOrder = async () => {
    setPayError('')
    if (!validate()) return
    setBusy(true)
    const orderId = 'BT' + Date.now().toString().slice(-7)

    if (method === 'cod') return finish(orderId, 'Cash on delivery')

    if (!key) { // no Razorpay key yet: demo mode, no real payment
      await sleep(1200)
      return finish(orderId, 'Online payment (demo mode, nothing was charged)')
    }

    try { await loadRazorpay() } catch {
      setPayError('Could not load the payment window. Check your internet and try again.')
      setBusy(false)
      return
    }
    const rzp = new window.Razorpay({
      key,
      amount: total * 100, // paise
      currency: 'INR',
      name: 'BUN THEORY',
      description: 'Order ' + orderId,
      prefill: { name: form.name.trim(), contact: form.phone.trim() },
      theme: { color: '#e8731a' },
      handler: (res) => finish(orderId, 'Paid online', res.razorpay_payment_id),
      modal: { ondismiss: () => setBusy(false) },
    })
    rzp.on('payment.failed', () => { setPayError('Payment failed. Please try again.'); setBusy(false) })
    rzp.open()
  }

  return (
    <section className="order">
      <div className="wrap">
        <button className="crumb" onClick={back}><ArrowLeft size={16} /> Back to menu</button>
        <h1 className="h2">Checkout</h1>

        <div className="co-grid">
          <div>
            <div className="co-card">
              <h2>1. Delivery details</h2>
              <div className="two">
                <div className="field">
                  <label htmlFor="c-name">Full name</label>
                  <input id="c-name" value={form.name} onChange={set('name')} autoComplete="name" />
                  {errors.name && <small className="err">{errors.name}</small>}
                </div>
                <div className="field">
                  <label htmlFor="c-phone">Mobile number</label>
                  <input id="c-phone" type="tel" inputMode="numeric" maxLength={10} value={form.phone} onChange={set('phone')} autoComplete="tel" />
                  {errors.phone && <small className="err">{errors.phone}</small>}
                </div>
              </div>
              <div className="field">
                <label htmlFor="c-addr">Delivery address</label>
                <textarea id="c-addr" rows={3} value={form.address} onChange={set('address')} autoComplete="street-address" />
                {errors.address && <small className="err">{errors.address}</small>}
              </div>
              <div className="field">
                <label htmlFor="c-land">Landmark or note for the kitchen (optional)</label>
                <input id="c-land" value={form.landmark} onChange={set('landmark')} />
              </div>
            </div>

            <div className="co-card">
              <h2>2. Payment method</h2>
              <fieldset className="pay">
                <legend className="sr-only">Payment method</legend>
                {[
                  ['online', CreditCard, 'Pay online', 'UPI, cards, netbanking, wallets'],
                  ['cod', Banknote, 'Cash on delivery', 'Pay when your order arrives'],
                ].map(([id, Icon, t, s]) => (
                  <label key={id} className={'pay-opt' + (method === id ? ' on' : '')}>
                    <input type="radio" name="pay" value={id} checked={method === id} onChange={() => setMethod(id)} />
                    <Icon size={22} />
                    <span><b>{t}</b><small>{s}</small></span>
                  </label>
                ))}
                {method === 'online' && !key && <small className="muted">Demo mode: no real payment is taken until a Razorpay key is added.</small>}
              </fieldset>
              {payError && <p className="err" role="alert">{payError}</p>}
            </div>
          </div>

          <aside className="co-card co-sum" aria-label="Order summary">
            <h2>Order summary</h2>
            <ul>
              {items.map((i) => (
                <li key={i.id}><span>{i.qty} × {i.name}</span><span>{inr(i.price * i.qty)}</span></li>
              ))}
            </ul>
            <Totals>
              <button className="btn btn-primary btn-full" onClick={placeOrder} disabled={busy}>
                {busy ? 'PROCESSING…' : method === 'cod' ? `PLACE ORDER · ${inr(total)}` : <><Lock size={16} /> PAY {inr(total)}</>}
              </button>
            </Totals>
          </aside>
        </div>
      </div>
    </section>
  )
}