import { motion } from 'framer-motion'

const base =
  'group relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-medium tracking-[-0.01em] transition-[background,color,border-color,box-shadow] duration-300 select-none'

const variants = {
  primary:
    'bg-white text-ink hover:bg-violet-50 shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_30px_-8px_rgba(167,139,250,0.55)] hover:shadow-[0_0_0_1px_rgba(255,255,255,0.2),0_10px_40px_-6px_rgba(167,139,250,0.75)]',
  violet:
    'bg-violet-600 text-white hover:bg-violet-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_30px_-10px_rgba(139,92,246,0.9)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_10px_40px_-8px_rgba(139,92,246,1)]',
  ghost:
    'border border-line-strong bg-white/[0.03] text-white hover:border-white/25 hover:bg-white/[0.07] backdrop-blur',
}

const sizes = {
  sm: 'h-9 px-4',
  md: 'h-11 px-5',
  lg: 'h-12 px-6 text-[15px]',
}

/**
 * Renders an <a>. Pass `external` for links that open the Telegram bot.
 */
export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  external = false,
  className = '',
  children,
  ...rest
}) {
  return (
    <motion.a
      href={href}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </motion.a>
  )
}
