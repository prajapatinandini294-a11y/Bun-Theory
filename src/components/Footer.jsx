import { useState } from 'react'
import { Instagram, Twitter, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react'
import { NAV } from '../data.js'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const submit = (e) => { e.preventDefault(); if (email.includes('@')) { setDone(true); setEmail('') } }
  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer id="contact" className="footer">
      <div className="wrap footer-grid">
        <div>
          <div className="logo static">BUN<b>THEORY</b></div>
          <p className="muted">Not just a burger. It&rsquo;s an experience.</p>
          <div className="socials">
            {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#home" aria-label="Social link" onClick={(e) => e.preventDefault()}><Icon size={20} /></a>
            ))}
          </div>
        </div>
        <div>
          <h4>Quick links</h4>
          {NAV.map((n) => <button key={n.id} className="flink" onClick={() => go(n.id)}>{n.label}</button>)}
        </div>
        <div>
          <h4>Contact</h4>
          <p className="muted row"><MapPin size={16} /> 14 Burger Lane, Connaught Place, New Delhi</p>
          <p className="muted row"><Phone size={16} /> +91 98765 43210</p>
          <p className="muted row"><Mail size={16} /> hello@buntheory.in</p>
        </div>
        <div>
          <h4>Newsletter</h4>
          {done ? <p className="muted">You&rsquo;re in. Look out for new burgers and offers.</p> : (
            <form onSubmit={submit} className="news">
              <input type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Email address" />
              <button className="btn btn-primary">JOIN</button>
            </form>
          )}
        </div>
      </div>
      <div className="wrap copy">&copy; {new Date().getFullYear()} BUN THEORY. A fictional brand made for a demo.</div>
    </footer>
  )
}