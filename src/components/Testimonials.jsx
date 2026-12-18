import { Star } from 'lucide-react'
import { REVIEWS } from '../data.js'

export default function Testimonials() {
  return (
    <section className="section reviews">
      <div className="wrap">
        <h2 className="h2">Heard at the counter</h2>
        <div className="grid">
          {REVIEWS.map((r) => (
            <figure className="review" key={r.name}>
              <div className="stars" aria-label={`${r.rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((n) => <Star key={n} size={18} fill={n <= r.rating ? 'currentColor' : 'none'} />)}
              </div>
              <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
              <figcaption><b>{r.name}</b><span>{r.where}</span></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}