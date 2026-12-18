export const NAV = [
  { label: 'Home', id: 'home' },
  { label: 'Our Menu', id: 'menu' },
  { label: 'Our Story', id: 'story' },
  { label: 'Contact', id: 'contact' },
]

export const CATEGORIES = ['All', 'Burgers', 'Chicken', 'Sides']

export const MENU = [
  { id: 1, category: 'Burgers', veg: false, best: true, photo: 'classic-smash', name: 'Classic Smash Burger', desc: 'Single smashed patty, American cheese, pickles and house sauce on a toasted brioche bun.', price: 249, art: { patties: 1, cheese: true } },
  { id: 2, category: 'Burgers', veg: false, best: true, photo: 'double-trouble', name: 'Double Trouble', desc: 'Two crusty smash patties, double cheddar, caramelised onions and smoky mayo.', price: 349, art: { patties: 2, cheese: true, sauce: '#a8552a' } },
  { id: 3, category: 'Burgers', veg: false, photo: 'fiery-inferno', name: 'Fiery Inferno', desc: 'Pepper jack, charred jalapeños and a slow-burn ghost pepper glaze.', price: 329, art: { patties: 1, cheese: true, spicy: true, sauce: '#d12d1a' } },
  { id: 4, category: 'Burgers', veg: false, photo: 'cheese-overload', name: 'Cheese Overload', desc: 'Three melted cheeses, a cheddar crisp and a molten cheese sauce centre.', price: 379, art: { patties: 2, cheese: true, sauce: '#f5b82e' } },
  { id: 9, category: 'Burgers', veg: true, photo: 'veggie-crunch', name: 'Veggie Crunch Burger', desc: 'Crispy potato and pea patty, fresh lettuce, tomato and mint mayo.', price: 219, art: { patties: 1, cheese: true, sauce: '#6aa84f' } },
  { id: 10, category: 'Burgers', veg: true, photo: 'paneer-tikka', name: 'Paneer Tikka Burger', desc: 'Tandoori-spiced paneer steak, onion rings and a tangy mint chutney.', price: 259, art: { patties: 1, chicken: true, sauce: '#e8731a' } },
  { id: 5, category: 'Chicken', veg: false, best: true, photo: 'crispy-chicken', name: 'Crispy Chicken Burger', desc: 'Buttermilk-brined chicken thigh, shredded lettuce and garlic aioli.', price: 289, art: { chicken: true, sauce: '#efe3c4' } },
  { id: 7, category: 'Chicken', veg: false, photo: 'spicy-zinger', name: 'Spicy Zinger Chicken', desc: 'Extra-crunchy chicken thigh, hot honey drizzle and pickled jalapeños.', price: 309, art: { chicken: true, spicy: true, sauce: '#d12d1a' } },
  { id: 6, category: 'Sides', veg: true, photo: 'loaded-fries', name: 'Loaded Fries', desc: 'Skin-on fries with cheese sauce, jalapeños and crispy onions.', price: 179, art: { kind: 'fries' } },
  { id: 8, category: 'Sides', veg: true, photo: 'peri-peri-fries', name: 'Peri Peri Fries', desc: 'Crispy fries tossed in smoky peri peri seasoning with a garlic dip.', price: 149, art: { kind: 'fries' } },
]

// "was" is the price if you bought each item separately.
export const COMBOS = [
  { id: 101, photo: 'classic-smash', name: 'Classic Combo', items: 'Classic Smash Burger + Loaded Fries + Cold Drink', price: 399, was: 517, art: { patties: 1, cheese: true } },
  { id: 102, photo: 'double-trouble', name: 'Double Trouble Combo', items: 'Double Trouble + Loaded Fries + Cold Drink', price: 549, was: 617, art: { patties: 2, cheese: true, sauce: '#a8552a' } },
  { id: 103, photo: 'crispy-chicken', name: 'Crunch Combo', items: 'Crispy Chicken Burger + Loaded Fries + Cold Drink', price: 449, was: 557, art: { chicken: true, sauce: '#efe3c4' } },
]

export const LAYERS = [
  { name: 'Toasted Brioche Base', text: 'Baked every morning, buttered and toasted until the edges turn golden.' },
  { name: 'Smashed Beef Patty', text: 'A blend of chuck and brisket, smashed hard on a blazing griddle for a lacy crust.' },
  { name: 'Aged Cheddar', text: 'Melted straight onto the patty so it drapes over every edge.' },
  { name: 'Crisp Lettuce', text: 'Iceberg, kept cold until the moment it lands on your burger.' },
  { name: 'Vine Tomato', text: 'Thick slices from farms we visit ourselves, sliced to order.' },
  { name: 'Sesame Crown', text: 'A soft, domed top bun with toasted white sesame seeds.' },
]

export const REVIEWS = [
  { name: 'Aarav Mehta', where: 'Gurugram', rating: 5, text: 'The Double Trouble is the best smash burger I have had in India. The crust on the patty is unreal.' },
  { name: 'Sanya Kapoor', where: 'South Delhi', rating: 5, text: 'Fiery Inferno actually has heat, and it still tastes like a burger. Already ordered it three times this month.' },
  { name: 'Rohan Iyer', where: 'Noida', rating: 4, text: 'Loaded Fries are enough for two people. Burgers arrived hot, which is rare for delivery.' },
]

export const inr = (n) => '₹' + n.toLocaleString('en-IN')