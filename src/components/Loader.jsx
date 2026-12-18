import { motion } from 'framer-motion'

export default function Loader() {
  return (
    <motion.div className="loader" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <div className="loader-logo">BUN THEORY</div>
      <div className="loader-bar"><span /></div>
    </motion.div>
  )
}