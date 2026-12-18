import { motion } from 'framer-motion'
import { Leaf, Award, Flame } from 'lucide-react'

const PILLARS = [
  { icon: Leaf, title: 'Fresh ingredients', text: 'Beef is ground daily. Vegetables arrive each morning. Nothing sits in a freezer for weeks.' },
  { icon: Award, title: 'Premium quality', text: 'Brioche baked for us, cheddar aged for months, and sauces made from scratch in our kitchen.' },
  { icon: Flame, title: 'Made with passion', text: 'Every burger is smashed, seared and stacked by a cook who tastes before it leaves the pass.' },
]

export default function Story() {
  return (
    <section id="story" className="section story">
      <div className="wrap">
        <motion.h2 className="story-big" initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          We started BUN THEORY because a burger deserves better than fast.
        </motion.h2>
        <div className="story-cols">
          <p className="lead">It began as a weekend pop-up with one griddle and one rule: if we would not eat it ourselves, we would not serve it. Today the rule is the same, only the queue is longer. Our story is simple. Great bread, great beef, and the patience to get both right.</p>
          <div className="pillars">
            {PILLARS.map(({ icon: Icon, title, text }) => (
              <div className="pillar" key={title}>
                <Icon size={28} />
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}