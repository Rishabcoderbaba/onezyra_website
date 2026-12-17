import { motion } from 'framer-motion'
import { Compass, MousePointerClick, Send } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal, { ease } from './ui/Reveal'

const STEPS = [
  { n: '01', icon: Compass, title: 'Explore', text: 'Browse available offerings on ONEZYRA.' },
  { n: '02', icon: MousePointerClick, title: 'Apply', text: 'Select your preferred option and click Apply Now.' },
  { n: '03', icon: Send, title: 'Access', text: 'You will be redirected to our official Telegram bot to continue the process.' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative border-y border-line bg-surface/40 py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="Three steps. That's it."
          description="No accounts, no forms. Pick what you want and continue on Telegram."
        />

        <div className="relative mt-16">
          {/* connector line (desktop) */}
          <div aria-hidden="true" className="absolute left-[16.66%] right-[16.66%] top-7 hidden h-px bg-line md:block">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-violet-500/0 via-violet-400 to-violet-500/0"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: '-120px' }}
              transition={{ duration: 1.4, ease, delay: 0.2 }}
            />
          </div>
          {/* connector line (mobile) */}
          <div aria-hidden="true" className="absolute bottom-10 left-7 top-10 w-px bg-line md:hidden" />

          <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
            {STEPS.map(({ n, icon: Icon, title, text }, i) => (
              <Reveal as="li" key={n} delay={0.15 + i * 0.15} className="group flex gap-5 md:flex-col md:items-center md:text-center">
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-line-strong bg-ink shadow-[0_0_0_6px_var(--color-ink)] transition-colors duration-500 group-hover:border-violet-400/50">
                  <Icon className="h-5 w-5 text-violet-200" strokeWidth={1.75} />
                </div>
                <div className="pt-1 md:pt-6">
                  <span className="font-mono text-xs tracking-wider text-violet-300/80">{n}</span>
                  <h3 className="mt-1.5 text-xl font-semibold tracking-[-0.02em] text-white">{title}</h3>
                  <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted md:mx-auto">{text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
