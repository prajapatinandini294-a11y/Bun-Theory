// Tiny hash-based routing: #order, #order/checkout, #order/track. No extra library needed.
export function route() {
  const h = window.location.hash.replace(/^#\/?/, '')
  const [page, sub] = h.split('/')
  return { page: page === 'order' ? 'order' : 'home', sub: sub || 'menu' }
}

// Go to a section of the home page, even when you are on the order page.
export function goTo(id) {
  if (route().page === 'order') {
    window.location.hash = ''
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 150)
  } else {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
}