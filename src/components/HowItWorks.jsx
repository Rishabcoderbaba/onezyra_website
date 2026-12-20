import { ArrowDown, Search, MousePointerClick, Link2, TrendingUp } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'

const STEPS = [
  { icon: Search, title: 'Explore', text: 'Discover opportunities across our four categories.' },
  { icon: MousePointerClick, title: 'Choose', text: 'Select the opportunity that matches your goals.' },
  { icon: Link2, title: 'Connect', text: 'Access the relevant resource or service provider.' },
  { icon: TrendingUp, title: 'Grow', text: 'Take the next step towards your personal and professional goals.', last: true },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title" className="relative border-y border-line bg-surface/40 py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <SectionHeading
          id="how-title"
          align="left"
          eyebrow="How it works"
          title="Four steps to your next opportunity"
          description="Simple from start to finish. Explore, choose, connect and grow."
        />

        <Reveal>
          <ol className="relative rounded-[2rem] border border-line-strong bg-[#141416] p-6 shadow-[0_30px_100px_-40px_rgba(124,58,237,0.45)] sm:p-9">
            <div aria-hidden="true" className="hairline-top absolute inset-x-14 top-0 h-px" />
            {STEPS.map(({ icon: Icon, title, text, last }, i) => (
              <li key={title}>
                <Reveal delay={0.1 + i * 0.12} className="flex items-center gap-5 sm:gap-6">
                  <span
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl sm:h-16 sm:w-16 ${
                      last ? 'bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.06)]' : 'bg-white/[0.05]'
                    }`}
                  >
                    <Icon className={`h-6 w-6 ${last ? 'text-emerald-400' : 'text-white'}`} strokeWidth={2} />
                  </span>
                  <span>
                    <span className="block text-lg font-semibold tracking-[-0.02em] text-white sm:text-xl">{title}</span>
                    <span className="mt-1 block text-[15px] leading-snug text-soft sm:text-base">{text}</span>
                  </span>
                </Reveal>
                {!last && (
                  <span aria-hidden="true" className="flex w-14 justify-center py-3 sm:w-16">
                    <ArrowDown className="h-4 w-4 text-muted" />
                  </span>
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  )
}
