import { useCart } from '../context/CartContext.jsx'
import { inr } from '../data.js'

export default function Totals({ children }) {
  const { subtotal, gst, delivery, total } = useCart()
  return (
    <div className="totals">
      <div><span>Subtotal</span><span>{inr(subtotal)}</span></div>
      <div><span>GST (5%)</span><span>{inr(gst)}</span></div>
      <div><span>Delivery</span><span>{delivery ? inr(delivery) : 'Free'}</span></div>
      <div className="grand"><span>Total</span><span>{inr(total)}</span></div>
      {children}
    </div>
  )
}