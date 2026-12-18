import FoodArt from './FoodArt.jsx'

// Picks up every image in src/assets/food automatically.
const files = import.meta.glob('../assets/food/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' })
const byName = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.[^.]+$/, ''), url])
)

// Shows the photo if it exists, otherwise falls back to the illustration.
export default function FoodPhoto({ item }) {
  const src = byName[item.photo]
  if (!src) return <FoodArt {...item.art} />
  return <img className="food-photo" src={src} alt={item.name} loading="lazy" />
}