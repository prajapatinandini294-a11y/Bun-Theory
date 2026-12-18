import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'

const CartCtx = createContext(null)
const KEY = 'bun-theory-cart'

function reducer(state, a) {
  switch (a.type) {
    case 'add':
      return state.some((i) => i.id === a.item.id)
        ? state.map((i) => (i.id === a.item.id ? { ...i, qty: i.qty + 1 } : i))
        : [...state, { id: a.item.id, name: a.item.name, price: a.item.price, art: a.item.art, qty: 1 }]
    case 'inc':
      return state.map((i) => (i.id === a.id ? { ...i, qty: i.qty + 1 } : i))
    case 'dec':
      return state.map((i) => (i.id === a.id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0)
    case 'remove':
      return state.filter((i) => i.id !== a.id)
    case 'clear':
      return []
    default:
      return state
  }
}

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, [], load)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* storage unavailable */ }
  }, [items])

  const value = useMemo(() => {
    const count = items.reduce((n, i) => n + i.qty, 0)
    const subtotal = items.reduce((n, i) => n + i.qty * i.price, 0)
    const gst = Math.round(subtotal * 0.05)
    const delivery = subtotal === 0 || subtotal >= 600 ? 0 : 30
    return { items, dispatch, open, setOpen, count, subtotal, gst, delivery, total: subtotal + gst + delivery }
  }, [items, open])

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>
}

export const useCart = () => useContext(CartCtx)