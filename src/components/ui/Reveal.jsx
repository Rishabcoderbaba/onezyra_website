import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]

export default function Reveal({ children, delay = 0, y = 18, className = '', as = 'div' }) {
  const Comp = motion[as]
  return (
    <Comp
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease }}
      className={className}
    >
      {children}
    </Comp>
  )
}
