import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, Check, Tag } from 'lucide-react'
import { MENU, COMBOS, CATEGORIES, inr } from '../data.js'
import { useCart } from '../context/CartContext.jsx'
import FoodArt from './FoodArt.jsx'

// One button used by both menu cards and combo cards.
function AddButton({ item, label = 'ADD TO CART', className = '' }) {
  const { dispatch } = useCart()
  const [added, setAdded] = useState(false)
  const add = () => {
    dispatch({ type: 'add', item })
    setAdded(true)
    setTimeout(() => setAdded(false), 1100)
  }
  return (
    <button className={'btn btn-primary ' + className + (added ? ' is-added' : '')} onClick={add}>
      {added ? <><Check size={18} /> ADDED</> : <><Plus size={18} /> {label}</>}
    </button>
  )
}

function Combo({ c }) {
  return (
    <div className="combo">
      <span className="combo-tag"><Tag size={14} /> SAVE {inr(c.was - c.price)}</span>
      <div className="combo-art"><FoodArt {...c.art} /></div>
      <div className="combo-info">
        <h3>{c.name}</h3>
        <p>{c.items}</p>
        <div className="combo-price"><b>{inr(c.price)}</b><s>{inr(c.was)}</s></div>
      </div>
      <AddButton item={c} label="ADD COMBO" />
    </div>
  )
}

function Card({ item, i }) {
  return (
    <motion.article className="card" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: (i % 3) * 0.08, duration: 0.6 }}>
      <div className="card-art"><FoodArt {...item.art} /></div>
      <div className="card-body">
        <div className="card-top"><h3>{item.name}</h3><span className="price">{inr(item.price)}</span></div>
        <p>{item.desc}</p>
        <AddButton item={item} className="btn-full" />
      </div>
    </motion.article>
  )
}

export default function Menu() {
  const [cat, setCat] = useState('All')
  const list = cat === 'All' ? MENU : MENU.filter((m) => m.category === cat)

  return (
    <section id="menu" className="section">
      <div className="wrap">
        <h2 className="h2">Our Signature <em>Menu</em></h2>
        <p className="lead">Everything is cooked to order, so give us a few minutes.</p>

        <div className="offers">
          <div className="offers-head"><h3>Combo deals</h3><span>Burger + fries + drink, for less</span></div>
          <div className="combos">{COMBOS.map((c) => <Combo key={c.id} c={c} />)}</div>
        </div>

        <div className="tabs" role="tablist" aria-label="Menu categories">
          {CATEGORIES.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={'tab' + (cat === c ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>

        <div className="grid" key={cat}>
          {list.map((m, i) => <Card key={m.id} item={m} i={i} />)}
        </div>
      </div>
    </section>
  )
}