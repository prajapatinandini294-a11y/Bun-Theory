import { useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { LAYERS } from '../data.js'

gsap.registerPlugin(ScrollTrigger)

// x, y, rotation of each sesame seed on the top bun
const SEEDS = [
  [130, 165, -35], [168, 142, -12], [208, 138, 4], [248, 146, 18], [284, 172, 36],
  [112, 196, -40], [150, 188, -18], [190, 172, -2], [230, 180, 10], [268, 204, 30],
  [96, 226, -45], [135, 222, -25], [176, 212, -5], [220, 222, 8], [262, 232, 20], [304, 226, 42],
]
const CHAR = [[80, 290], [120, 296], [160, 284], [205, 298], [245, 288], [290, 296], [320, 284], [100, 276], [185, 280], [270, 278]]

export default function BurgerBuilder() {
  const root = useRef(null)
  const [active, setActive] = useState(0)

    useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const layers = gsap.utils.toArray('.layer')
      gsap.set(layers, { y: -260, opacity: 0 })
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=1500', pin: true, scrub: 0.6 },
      })
      layers.forEach((el, i) => {
        tl.call(() => setActive(i), null, i)
        tl.to(el, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, i)
      })
      tl.to({}, { duration: 0.6 })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="builder" ref={root}>
      <div className="wrap builder-grid">
        <div className="builder-copy">
          <h2 className="h2">Built layer by layer</h2>
          <p className="lead">Scroll to watch the burger come together.</p>
          <ol className="layer-list">
            {LAYERS.map((l, i) => (
              <li key={l.name} className={i === active ? 'on' : i < active ? 'done' : ''}>
                <h3>{l.name}</h3>
                <p>{l.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="stack" aria-hidden="true">
          <svg className="burger-svg" viewBox="0 90 400 270">
            <defs>
              <linearGradient id="gBunB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e8a850" /><stop offset="1" stopColor="#bf7226" /></linearGradient>
              <linearGradient id="gBunT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f4bd6a" /><stop offset="1" stopColor="#c97b2a" /></linearGradient>
              <linearGradient id="gPatty" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5b3420" /><stop offset="1" stopColor="#331b10" /></linearGradient>
              <linearGradient id="gTomato" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ea4a30" /><stop offset="1" stopColor="#b82a18" /></linearGradient>
            </defs>

            {/* 1. bottom bun */}
            <g className="layer">
              <path d="M54 308 H346 V324 Q346 346 320 346 H80 Q54 346 54 324 Z" fill="url(#gBunB)" />
              <path d="M70 336 Q200 346 330 336" fill="none" stroke="#a45f1d" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
            </g>

            {/* 2. beef patty */}
            <g className="layer">
              <path d="M48 292 Q48 270 70 268 Q90 262 110 268 Q130 262 150 268 Q170 262 190 268 Q210 262 230 268 Q250 262 270 268 Q290 262 310 268 Q330 262 340 270 Q352 274 352 292 Q352 312 330 312 H70 Q48 312 48 292 Z" fill="url(#gPatty)" />
              {CHAR.map(([x, y], i) => (
                <ellipse key={i} cx={x} cy={y} rx={i % 2 ? 9 : 6} ry="2.6" fill={i % 3 ? '#2a140a' : '#7a4a2c'} opacity=".8" />
              ))}
            </g>

            {/* 3. melted cheddar */}
            <g className="layer">
              <path d="M48 262 H352 V270 Q352 274 346 274 H322 Q320 298 308 298 Q296 298 294 274 H226 Q224 288 214 288 Q204 288 202 274 H116 Q114 304 102 304 Q90 304 88 274 H54 Q48 274 48 270 Z" fill="#f5b82e" />
              <rect x="56" y="263.5" width="288" height="2.5" rx="1.2" fill="#ffe08a" opacity=".75" />
            </g>

            {/* 4. lettuce */}
            <g className="layer">
              <path d="M36 264 Q48 238 62 252 T90 252 T118 252 T146 252 T174 252 T202 252 T230 252 T258 252 T286 252 T314 252 T342 252 T364 256 V264 Z" fill="#4f8f3a" />
              <path d="M48 262 Q60 242 74 256 T102 256 T130 256 T158 256 T186 256 T214 256 T242 256 T270 256 T298 256 T326 256 T352 260 V262 Z" fill="#7cbd57" />
            </g>

            {/* 5. tomato */}
            <g className="layer">
              <rect x="62" y="236" width="276" height="18" rx="9" fill="url(#gTomato)" />
              <rect x="82" y="239" width="236" height="3" rx="1.5" fill="#ff8b6d" opacity=".55" />
            </g>

            {/* 6. sesame top bun */}
            <g className="layer">
              <path d="M52 236 Q52 120 200 112 Q348 120 348 236 Q348 244 340 244 H60 Q52 244 52 236 Z" fill="url(#gBunT)" />
              <path d="M84 190 Q100 140 170 124" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="8" strokeLinecap="round" />
              {SEEDS.map(([x, y, r], i) => (
                <ellipse key={i} cx={x} cy={y} rx="7" ry="3.5" fill="#f8efd8" transform={`rotate(${r} ${x} ${y})`} />
              ))}
            </g>
          </svg>
        </div>
      </div>
    </section>
  )
}