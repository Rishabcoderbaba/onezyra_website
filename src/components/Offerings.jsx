import { Library, LayoutGrid, Infinity as InfinityIcon, Check, ArrowUpRight } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import SpotlightCard from './ui/SpotlightCard'
import Reveal from './ui/Reveal'
import Button from './ui/Button'
import { PAYLOADS } from '../config/site'
import { telegramLink } from '../lib/telegram'

const OFFERINGS = [
  {
    icon: Library,
    title: 'Premium Resources',
    points: ['Access exclusive digital resources.', 'Organized and easy-to-access content.'],
    payload: PAYLOADS.getStarted,
  },
  {
    icon: LayoutGrid,
    title: 'Exclusive Sections',
    points: ['Unlock individual premium sections.', 'Affordable access to selected content.'],
    payload: PAYLOADS.individualSection,
  },
  {
    icon: InfinityIcon,
    title: 'Full Access',
    points: ['Unlock all available sections.', 'One complete access option.'],
    payload: PAYLOADS.fullAccess,
    featured: true,
  },
]

export default function Offerings() {
  return (
    <section id="offerings" aria-labelledby="offerings-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="offerings-title"
          eyebrow="Offerings"
          title="What you can unlock"
          description="Three simple ways to access ONEZYRA. Pick one and tap Apply Now to continue on our official Telegram bot."
        />

        <div className="mt-14 grid gap-4 md:grid-cols-3 md:gap-5">
          {OFFERINGS.map(({ icon: Icon, title, points, payload, featured }, i) => (
            <Reveal key={title} delay={i * 0.08} className="h-full">
              <SpotlightCard highlight={featured} className="h-full">
                <article className="flex h-full flex-col p-6 sm:p-7">
                  <div className="flex items-start justify-between">
                    <div className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-gradient-to-b from-white/[0.08] to-white/[0.01] shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-colors duration-500 group-hover:border-violet-400/40">
                      <Icon className="h-5 w-5 text-violet-200 transition-transform duration-500 group-hover:scale-110" strokeWidth={1.75} />
                    </div>
                    <span className="font-mono text-xs text-white/25">0{i + 1}</span>
                  </div>

                  <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em] text-white">{title}</h3>

                  <ul className="mt-4 mb-8 space-y-2.5">
                    {points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[15px] leading-snug text-soft">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-violet-300/80" strokeWidth={2.25} />
                        {p}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto border-t border-line pt-5">
                    <Button
                      href={telegramLink(payload)}
                      external
                      variant={featured ? 'violet' : 'ghost'}
                      className="w-full"
                      aria-label={`Apply Now for ${title}`}
                    >
                      Apply Now
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Button>
                  </div>
                </article>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
