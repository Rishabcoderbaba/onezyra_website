import { Layers, Users, Sparkles, ShieldCheck, Info } from 'lucide-react'
import Reveal from './ui/Reveal'

const POINTS = [
  {
    icon: Layers,
    title: 'What we provide',
    text: 'Earning opportunities, financial services, premium courses and unique job opportunities, discovered in one place.',
  },
  {
    icon: Users,
    title: 'Who it is for',
    text: 'Students, job seekers, freelancers and anyone looking to learn new skills or build an additional income.',
  },
  {
    icon: Sparkles,
    title: 'Why we are different',
    text: 'Instead of searching across dozens of apps and sites, you get one organized place to explore and compare.',
  },
  {
    icon: ShieldCheck,
    title: 'Our role',
    text: 'We are a digital service provider. We help you discover options; the final decision always stays with you.',
  },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-violet-300/90">
                <span className="h-px w-5 bg-violet-400/60" />
                About
              </span>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 id="about-title" className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl sm:leading-[1.05]">
                What is <span className="text-gradient">ONEZYRA?</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-soft">
              ONEZYRA (One Zyra) is an all-in-one digital opportunity platform. It connects people with earning
              opportunities, financial services, premium educational courses and unique job opportunities.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={0.08 + i * 0.06} className="h-full">
              <div className="group h-full rounded-2xl border border-line bg-surface p-6 transition-colors duration-500 hover:border-line-strong">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong bg-white/[0.03] transition-colors group-hover:border-violet-400/40">
                  <Icon className="h-[18px] w-[18px] text-violet-200" strokeWidth={1.75} />
                </span>
                <h3 className="mt-5 text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-6 flex items-start gap-3 rounded-2xl border border-violet-400/20 bg-violet-500/[0.06] px-5 py-4 text-sm leading-relaxed text-soft">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
            ONEZYRA is a service provider and opportunity discovery platform. We are not a direct lender or a
            recruitment company.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
