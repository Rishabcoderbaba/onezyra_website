import { Boxes, Sparkles, Wallet } from 'lucide-react'
import Reveal from './ui/Reveal'
import { LogoMark } from './ui/Logo'

const VALUES = [
  { icon: Boxes, title: 'All in one place', text: 'Digital resources and exclusive content, brought together.' },
  { icon: Sparkles, title: 'Simple by design', text: 'Discovering what you need should feel effortless.' },
  { icon: Wallet, title: 'Accessible', text: 'Flexible access, from a single section to everything.' },
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <Reveal>
            <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-violet-300/90">
              <span className="h-px w-5 bg-violet-400/60" />
              About
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 id="about-title" className="text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl sm:leading-[1.05]">
              Why <span className="text-gradient">ONEZYRA?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-soft">
              ONEZYRA (One Zyra) brings digital resources and exclusive content together in one simple, accessible platform. Our
              goal is to make discovering and accessing digital resources effortless.
            </p>
          </Reveal>
        </div>

        <div className="relative">
          <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-violet-700/10 blur-3xl" />
          <div className="relative overflow-hidden rounded-3xl border border-line bg-surface">
            <div aria-hidden="true" className="hairline-top absolute inset-x-10 top-0 h-px" />
            <div className="flex items-center gap-3 border-b border-line px-6 py-4">
              <LogoMark className="h-6 w-6" />
              <span className="text-sm font-medium tracking-wide text-white">ONEZYRA</span>
              <span className="ml-auto text-xs text-muted">Unlock Your Potential.</span>
            </div>
            <ul className="divide-y divide-line">
              {VALUES.map(({ icon: Icon, title, text }, i) => (
                <Reveal as="li" key={title} delay={0.1 + i * 0.08} className="group flex gap-4 px-6 py-5 transition-colors hover:bg-white/[0.02]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line-strong bg-white/[0.03] transition-colors group-hover:border-violet-400/40">
                    <Icon className="h-[18px] w-[18px] text-violet-200" strokeWidth={1.75} />
                  </div>
                  <div>
                    <h3 className="text-[15px] font-medium text-white">{title}</h3>
                    <p className="mt-0.5 text-sm text-muted">{text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
