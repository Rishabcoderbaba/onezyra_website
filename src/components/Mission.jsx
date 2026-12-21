import { Boxes, Eye, Scale, Send, Target, Telescope } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'

const WHY = [
  { icon: Boxes, title: 'One platform', text: 'Earning, loans, courses and jobs, without jumping between dozens of apps.' },
  { icon: Eye, title: 'Clear information', text: 'Simple explanations so you understand an option before you choose it.' },
  { icon: Scale, title: 'Honest by default', text: 'No guaranteed earnings, no guaranteed loan approvals, no fake promises.' },
  { icon: Send, title: 'Easy to reach', text: 'Everything runs through our official Telegram bot. No forms, no sign-up.' },
]

export default function Mission() {
  return (
    <section id="why" aria-labelledby="why-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="why-title"
          eyebrow="Why ONEZYRA"
          title="Why choose ONEZYRA?"
          description="One Platform. Endless Opportunities."
        />

        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {WHY.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="border-t border-line pt-6">
                <Icon className="h-5 w-5 text-violet-300" strokeWidth={1.75} />
                <h3 className="mt-4 text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-4 md:grid-cols-2">
          {[
            {
              icon: Telescope,
              label: 'Our vision',
              text: 'A world where everyone can find the right opportunity to learn, earn and grow, from one trusted place.',
            },
            {
              icon: Target,
              label: 'Our mission',
              text: 'To bring earning opportunities, financial services, practical courses and unique jobs together, explained simply and honestly.',
            },
          ].map(({ icon: Icon, label, text }, i) => (
            <Reveal key={label} delay={0.1 + i * 0.08} className="h-full">
              <div className="relative h-full overflow-hidden rounded-3xl border border-line bg-surface p-8 sm:p-10">
                <div aria-hidden="true" className="hairline-top absolute inset-x-12 top-0 h-px" />
                <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-violet-600/10 blur-3xl" />
                <span className="relative inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-violet-300/90">
                  <Icon className="h-4 w-4" /> {label}
                </span>
                <p className="relative mt-5 text-xl font-medium leading-snug tracking-[-0.02em] text-white sm:text-2xl">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
