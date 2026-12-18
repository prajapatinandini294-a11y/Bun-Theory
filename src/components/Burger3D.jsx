import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float } from '@react-three/drei'

const mat = (color, rough = 0.6) => <meshStandardMaterial color={color} roughness={rough} />
const ease = (p) => 1 - Math.pow(1 - p, 3)

// Drops a part in from above ("drop") or pops it up from nothing ("pop").
function Part({ i, ready, mode = 'drop', delay = 0.2, children }) {
  const ref = useRef()
  const t0 = useRef(null)
  useFrame(({ clock }) => {
    const g = ref.current
    if (!ready) { g.visible = false; return }
    if (t0.current === null) t0.current = clock.elapsedTime
    const p = Math.min(Math.max((clock.elapsedTime - t0.current - i * delay) / 0.9, 0), 1)
    const e = ease(p)
    g.visible = p > 0
    if (mode === 'drop') g.position.y = (1 - e) * 7
    else g.scale.setScalar(Math.max(e, 0.0001))
  })
  return <group ref={ref}>{children}</group>
}

// Each layer hovers up and down on its own rhythm, so the burger looks like it floats apart.
function Bob({ phase, amp = 0.07, children }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    ref.current.position.y = Math.sin(t * 1.2 + phase) * amp
    ref.current.rotation.z = Math.sin(t * 0.8 + phase) * 0.03
  })
  return <group ref={ref}>{children}</group>
}

function Seeds() {
  const seeds = useMemo(() => {
    const out = []
    const n = 26
    for (let i = 0; i < n; i++) {
      const phi = Math.acos(1 - (i + 0.5) / n) * 0.78
      const theta = i * 2.399963
      const r = 1.42
      out.push([r * Math.sin(phi) * Math.cos(theta), r * 0.72 * Math.cos(phi) + 0.42, r * Math.sin(phi) * Math.sin(theta), theta, phi])
    }
    return out
  }, [])
  return seeds.map(([x, y, z, t, p], i) => (
    <mesh key={i} position={[x, y, z]} rotation={[p, -t, 0]} scale={[1, 0.45, 1.8]}>
      <sphereGeometry args={[0.07, 10, 10]} />
      {mat('#f6ecd2', 0.5)}
    </mesh>
  ))
}

function Burger({ ready }) {
  const group = useRef()
  const t0 = useRef(null)
  useFrame(({ pointer, clock }) => {
    const g = group.current
    const t = clock.elapsedTime
    if (ready && t0.current === null) t0.current = t
    const p = t0.current === null ? 0 : Math.min((t - t0.current) / 2.4, 1)
    const spin = (1 - ease(p)) * Math.PI * 2
       g.rotation.y += (Math.sin(t * 0.4) * 0.35 + spin - g.rotation.y) * 0.08
    g.rotation.x += (0.28 - g.rotation.x) * 0.05
  })
  return (
    <group ref={group}>
      {/* bottom bun */}
      <Part i={0} ready={ready}><Bob phase={0}>
        <mesh position={[0, -1.9, 0]}><cylinderGeometry args={[1.3, 1.15, 0.4, 48]} />{mat('#d98a3d')}</mesh>
      </Bob></Part>
      {/* sauce + patty */}
      <Part i={1} ready={ready}><Bob phase={1}>
        <mesh position={[0, -1.4, 0]}><cylinderGeometry args={[1.28, 1.28, 0.1, 48]} />{mat('#f2d8a0', 0.4)}</mesh>
        <mesh position={[0, -1.05, 0]}><cylinderGeometry args={[1.42, 1.38, 0.5, 48]} />{mat('#4a2a1a', 0.9)}</mesh>
      </Bob></Part>
      {/* melted cheese */}
      <Part i={2} ready={ready}><Bob phase={2}>
        <group position={[0, -0.55, 0]}>
          <mesh rotation={[0, Math.PI / 4, 0]}><boxGeometry args={[2.6, 0.07, 2.6]} />{mat('#f5b82e', 0.3)}</mesh>
          {[[1.2, 0.2], [-0.9, 1.0], [0.1, -1.3], [-1.2, -0.5]].map(([x, z], k) => (
            <mesh key={k} position={[x, -0.2, z]}><cylinderGeometry args={[0.08, 0.06, 0.4, 10]} />{mat('#f5b82e', 0.3)}</mesh>
          ))}
        </group>
      </Bob></Part>
      {/* onion rings */}
      <Part i={3} ready={ready}><Bob phase={3}>
        <group position={[0, -0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <mesh><torusGeometry args={[1.25, 0.1, 12, 56]} />{mat('#b0306a', 0.5)}</mesh>
          <mesh position={[0, 0, 0.02]}><torusGeometry args={[0.8, 0.08, 12, 40]} />{mat('#d479a8', 0.5)}</mesh>
        </group>
      </Bob></Part>
      {/* tomato */}
      <Part i={4} ready={ready}><Bob phase={4}>
        <mesh position={[0, 0.3, 0]}><cylinderGeometry args={[1.3, 1.3, 0.16, 48]} />{mat('#c8301f', 0.35)}</mesh>
      </Bob></Part>
      {/* lettuce */}
      <Part i={5} ready={ready}><Bob phase={5}>
        <group position={[0, 0.75, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 2.2]}>
          <mesh><torusGeometry args={[1.38, 0.1, 12, 56]} />{mat('#6aa84f')}</mesh>
          <mesh rotation={[0.2, 0, 0]}><torusGeometry args={[1.2, 0.09, 12, 56]} />{mat('#8bc34a')}</mesh>
        </group>
      </Bob></Part>
      {/* top bun */}
      <Part i={6} ready={ready}><Bob phase={6}>
        <group position={[0, 0.9, 0]}>
          <mesh position={[0, 0.3, 0]} scale={[1, 0.72, 1]}>
            <sphereGeometry args={[1.45, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2]} />
            {mat('#e0983f', 0.55)}
          </mesh>
          <Seeds />
        </group>
      </Bob></Part>
    </group>
  )
}

const FLOATERS = [
  { p: [-2.9, 1.9, -0.5], k: 'tomato' }, { p: [2.9, 1.4, 0.3], k: 'lettuce' },
  { p: [2.9, 2.2, -0.5], k: 'onion' }, { p: [-2.6, -0.7, 0.6], k: 'onion' },
  { p: [-2.4, -1.7, 0.5], k: 'lettuce' }, { p: [2.6, -1.7, -0.3], k: 'tomato' },
  { p: [-1.8, 2.4, 0.4], k: 'drop' }, { p: [2.3, 0.1, 0.8], k: 'drop' },
  { p: [-2.3, 0.6, 0.8], k: 'pickle' },
]

function Floater({ p, k, i, ready }) {
  return (
    <Float speed={1.4 + i * 0.12} rotationIntensity={1.6} floatIntensity={1.4} position={p}>
      <Part i={i + 7} ready={ready} mode="pop" delay={0.12}>
        {k === 'tomato' && <mesh><cylinderGeometry args={[0.38, 0.38, 0.08, 28]} />{mat('#c8301f', 0.4)}</mesh>}
        {k === 'pickle' && <mesh><cylinderGeometry args={[0.3, 0.3, 0.07, 28]} />{mat('#7a9a2e')}</mesh>}
        {k === 'onion' && <mesh><torusGeometry args={[0.3, 0.07, 10, 28]} />{mat('#b0306a', 0.5)}</mesh>}
        {k === 'lettuce' && <mesh scale={[1, 1, 0.4]}><torusGeometry args={[0.38, 0.1, 10, 28]} />{mat('#6aa84f')}</mesh>}
        {k === 'drop' && <mesh scale={[1, 1.4, 1]}><sphereGeometry args={[0.12, 16, 16]} />{mat('#f5a623', 0.3)}</mesh>}
      </Part>
    </Float>
  )
}

function Scene({ ready }) {
  const width = useThree((s) => s.size.width)
  const s = Math.min(1, width / 640) // shrink on small screens so nothing is cut off
  return (
    <group scale={s}>
      <Float speed={1.4} floatIntensity={0.6} rotationIntensity={0.1}><Burger ready={ready} /></Float>
      {FLOATERS.map((f, i) => <Floater key={i} i={i} ready={ready} {...f} />)}
    </group>
  )
}

export default function Burger3D({ ready = true }) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.3, 8.5], fov: 36 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
      <hemisphereLight args={['#fff1d6', '#3b2a1a', 1.1]} />
      <directionalLight position={[4, 6, 5]} intensity={2.4} />
      <pointLight position={[-4, 1, 3]} intensity={18} color="#e8731a" />
      <Scene ready={ready} />
    </Canvas>
  )
}