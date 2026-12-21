export function LogoMark({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="oz-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#DDD6FE" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="#111114" />
      <rect x="0.5" y="0.5" width="31" height="31" rx="8.5" fill="none" stroke="rgba(255,255,255,0.1)" />
      <circle cx="16" cy="16" r="8" fill="none" stroke="url(#oz-g)" strokeWidth="2.75" />
      <circle cx="21.8" cy="10.2" r="2.3" fill="#F5F3FF" />
    </svg>
  )
}

export default function Logo({ className = '' }) {
  return (
    <a href="/#top" className={`inline-flex items-center gap-2.5 ${className}`} aria-label="ONEZYRA home">
      <LogoMark />
      <span className="text-[15px] font-semibold tracking-[0.14em] text-white">ONEZYRA</span>
    </a>
  )
}
