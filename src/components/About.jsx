import { useState } from 'react'
import { Layers, Users, Sparkles, ShieldCheck, Info, Plus } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './ui/Reveal'

const POINTS = [
  {
    icon: Layers,
    title: 'What we provide',
    text: 'Income opportunities, financial services, skill-building courses and unique career options, on one platform.',
    more: 'Four categories: Easy to Earn Money, Loan Services, Courses & Skills, and Unique Job Opportunities. Each one is explained simply, with what you need to know before you start.',
  },
  {
    icon: Users,
    title: 'Who it is for',
    text: 'Students, working professionals, entrepreneurs, homemakers, freelancers and job seekers.',
    more: 'Whether you want an extra income, a loan from a trusted provider, a new skill or a different kind of job, ONEZYRA helps you find options that match your interests, skills and ambitions.',
  },
  {
    icon: Sparkles,
    title: 'Why we are different',
    text: 'One easy-to-access place instead of dozens of scattered apps and websites.',
    more: 'We bring multiple resources together, explain them clearly and point you to official links, so you spend less time searching and more time growing.',
  },
  {
    icon: ShieldCheck,
    title: 'Our role',
    text: 'A digital service provider that helps you discover options. The final decision is always yours.',
    more: 'ONEZYRA is not a direct lender or a recruitment company. Loans are approved by lenders, jobs are offered by employers, and earnings depend on each platform.',
  },
]

function Point({ icon: Icon, title, text, more, i }) {
  const [open, setOpen] = useState(false)
  const id = `about-pt-${i}`
  return (
    <div className="group h-full rounded-2xl border border-line bg-surface transition-colors duration-500 hover:border-line-strong">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={id}
        className="flex h-full w-full flex-col p-6 text-left"
      >
        <span className="flex w-full items-start justify-between">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line-strong bg-white/[0.03] transition-colors group-hover:border-violet-400/40">
            <Icon className="h-[18px] w-[18px] text-violet-200" strokeWidth={1.75} />
          </span>
          <span className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300 ${open ? 'rotate-45 border-violet-400/50 bg-violet-500/10' : 'border-line-strong'}`}>
            <Plus className="h-4 w-4 text-white" />
          </span>
        </span>
        <span className="mt-5 text-base font-semibold text-white">{title}</span>
        <span className="mt-2 text-[15px] leading-relaxed text-muted">{text}</span>
        <AnimatePresence initial={false}>
          {open && (
            <motion.span
              id={id}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="block overflow-hidden"
            >
              <span className="mt-4 block border-t border-line pt-4 text-sm leading-relaxed text-soft">{more}</span>
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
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
            <div className="space-y-5 text-[17px] leading-relaxed text-soft">
              <p>
                ONEZYRA is an all-in-one digital opportunity platform designed to help individuals explore new income
                opportunities, access financial services, develop valuable skills, and discover unique career opportunities.
              </p>
              <p>
                Our mission is to bridge the gap between people and opportunities by bringing multiple resources together on
                a single, easy-to-access platform.
              </p>
              <p>
                Whether you are a student, working professional, entrepreneur, homemaker, freelancer, or job seeker,
                ONEZYRA helps you discover opportunities that match your interests, skills, and ambitions.
              </p>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={0.08 + i * 0.06}>
              <Point {...p} i={i} />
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
