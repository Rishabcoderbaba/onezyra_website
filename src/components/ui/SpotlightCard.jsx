import { useRef } from 'react'

/** Card with a soft violet spotlight that follows the cursor. */
export default function SpotlightCard({ children, className = '', highlight = false }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--x', `${e.clientX - r.left}px`)
    el.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={`group relative overflow-hidden rounded-2xl border bg-surface transition-[border-color,transform] duration-500 hover:-translate-y-1 ${
        highlight ? 'border-violet-400/30' : 'border-line hover:border-line-strong'
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(420px circle at var(--x, 50%) var(--y, 0%), rgba(139,92,246,0.13), transparent 45%)',
        }}
      />
      <div aria-hidden="true" className="hairline-top absolute inset-x-8 top-0 h-px opacity-40 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="relative h-full">{children}</div>
    </div>
  )
}
