import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, CheckCheck, Library, LayoutGrid, Infinity as InfinityIcon, Send } from 'lucide-react'
import { LogoMark } from './ui/Logo'

const OPTIONS = [
  { icon: Library, label: 'Premium Resources' },
  { icon: LayoutGrid, label: 'Exclusive Sections' },
  { icon: InfinityIcon, label: 'Full Access' },
]

// step: 1 user /start · 2 bot welcome · 3 options · 4 tap · 5 bot reply
const LAST = 5
const timings = [700, 700, 900, 1300, 1100, 3200]

function Bubble({ me, children }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`flex ${me ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug sm:text-sm ${
          me
            ? 'rounded-br-md bg-violet-600 text-white'
            : 'rounded-bl-md border border-line bg-white/[0.04] text-soft'
        }`}
      >
        {children}
      </div>
    </motion.div>
  )
}

export default function BotPreview() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState(reduce ? LAST : 0)

  useEffect(() => {
    if (reduce) return
    const id = setTimeout(() => setStep((s) => (s >= LAST ? 0 : s + 1)), timings[step])
    return () => clearTimeout(id)
  }, [step, reduce])

  return (
    <div className="relative mx-auto w-full max-w-md">
      <div aria-hidden="true" className="absolute -inset-x-10 -inset-y-8 rounded-[2.5rem] bg-violet-600/15 blur-3xl" />
      <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-surface/90 shadow-[0_40px_120px_-40px_rgba(124,58,237,0.6)] backdrop-blur-xl">
        <div aria-hidden="true" className="hairline-top absolute inset-x-10 top-0 h-px" />
        {/* header */}
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <LogoMark className="h-9 w-9" />
          <div className="text-left">
            <p className="text-sm font-semibold text-white">ONEZYRA</p>
            <p className="flex items-center gap-1.5 text-xs text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Official bot
            </p>
          </div>
          <span className="ml-auto rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">Telegram</span>
        </div>

        {/* chat */}
        <div className="flex h-[23.5rem] flex-col justify-end gap-2.5 overflow-hidden px-4 py-4 sm:h-[21.5rem]" aria-hidden="true">
          <AnimatePresence mode="popLayout">
            {step >= 1 && (
              <Bubble me key="start">
                <span className="flex items-center gap-1.5">/start <CheckCheck className="h-3.5 w-3.5 opacity-70" /></span>
              </Bubble>
            )}
            {step >= 2 && (
              <Bubble key="welcome">Welcome to ONEZYRA. Choose what you'd like to unlock.</Bubble>
            )}
            {step >= 3 && (
              <motion.div
                key="opts"
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="grid gap-1.5"
              >
                {OPTIONS.map(({ icon: Icon, label }, i) => {
                  const picked = step >= 4 && i === 2
                  return (
                    <div
                      key={label}
                      className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-[13px] transition-all duration-300 ${
                        picked
                          ? 'border-violet-400/60 bg-violet-500/15 text-white'
                          : 'border-line bg-white/[0.02] text-soft'
                      }`}
                    >
                      <Icon className="h-4 w-4 text-violet-300" strokeWidth={1.75} />
                      {label}
                      {picked && <Check className="ml-auto h-4 w-4 text-violet-200" />}
                    </div>
                  )
                })}
              </motion.div>
            )}
            {step >= 5 && (
              <Bubble key="reply">Full Access selected. Follow the steps here to continue.</Bubble>
            )}
          </AnimatePresence>
        </div>

        {/* input */}
        <div className="flex items-center gap-2 border-t border-line px-4 py-3">
          <div className="h-9 flex-1 rounded-full border border-line bg-white/[0.02] px-4 text-left text-xs leading-9 text-muted/70">Message</div>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600">
            <Send className="h-4 w-4 text-white" />
          </span>
        </div>
      </div>
    </div>
  )
}
