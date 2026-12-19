import { BriefcaseBusiness, TrendingUp, Wallet, ShieldCheck, ArrowUpRight } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import SpotlightCard from './ui/SpotlightCard'
import Reveal from './ui/Reveal'
import { PAYLOADS } from '../config/site'
import { telegramLink } from '../lib/telegram'

const GUIDES = [
  {
    icon: TrendingUp,
    title: 'High-Paying Jobs',
    text: 'Guides to find better-paying job opportunities and grow your income.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Jobs & Career',
    text: 'Career guidance and job-search resources, organized in one place.',
  },
  {
    icon: Wallet,
    title: 'Easy to Earn',
    text: 'Simple, practical guides to start earning online.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe Loan Guide',
    text: 'Pick RBI-regulated lenders, know your rights and spot fake loan apps.',
  },
]

export default function Guides() {
  return (
    <section id="guides" aria-labelledby="guides-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <SectionHeading
          id="guides-title"
          eyebrow="Guides"
          title="Popular guides on ONEZYRA"
          description="One solution for jobs, earning and money basics. Pick a guide and continue on our official Telegram bot."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GUIDES.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06} className="h-full">
              <SpotlightCard className="h-full">
                <a
                  href={telegramLink(PAYLOADS.getStarted)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col p-6"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line-strong bg-gradient-to-b from-white/[0.08] to-white/[0.01] transition-colors duration-500 group-hover:border-violet-400/40">
                      <Icon className="h-5 w-5 text-violet-200" strokeWidth={1.75} />
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold tracking-[-0.02em] text-white">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
                </a>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
