import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { TELEGRAM_SUPPORT_URL } from '../config/site'

const FAQS = [
  {
    q: 'What is ONEZYRA?',
    a: 'ONEZYRA (also written One Zyra) is an all-in-one digital opportunity platform. It connects people with earning opportunities, financial services, premium courses and unique job opportunities.',
  },
  {
    q: 'What does ONEZYRA offer?',
    a: 'Four categories: Easy to Earn Money, Loan Services, Courses & Skills, and Unique Job Opportunities. Pick what interests you and continue on our official Telegram bot.',
  },
  {
    q: 'Is ONEZYRA a lender or a recruitment company?',
    a: 'No. ONEZYRA is a service provider and opportunity discovery platform. We do not provide or approve loans, and we do not hire for other companies. You apply directly with the provider you choose.',
  },
  {
    q: 'Are earnings or loan approvals guaranteed?',
    a: 'No. Earnings depend on the app or platform and on your own effort, and every loan decision is made by the lender. We will never promise guaranteed income or guaranteed approval.',
  },
  {
    q: 'How can I access premium sections?',
    a: "Create a free account, choose a section for ₹149 or All Access for ₹399, and pay securely through Razorpay. The section unlocks instantly in your member area, together with its private Telegram group.",
  },
  {
    q: 'How does full access work?',
    a: "All Access unlocks all 4 sections for ₹399, a one-time payment that saves ₹197 compared with buying them one by one.",
  },
  {
    q: 'Where will I receive my purchased resources?',
    a: "In your member area on onezyra.in (log in, then open My ONEZYRA), and in the section's private Telegram group.",
  },
  {
    q: "Which payment methods can I use?",
    a: "UPI, debit and credit cards, net banking and wallets, through Razorpay. We never see or store your card or UPI details.",
  },
  {
    q: "Can I get a refund?",
    a: "Access unlocks instantly, so purchases cannot be cancelled. You get a full refund if you were charged twice, or if money was deducted but access did not unlock and we could not fix it within 48 hours. See our Refund Policy for details.",
  },
  {
    q: 'How do I contact support?',
    a: (
      <>
        Reach us through{' '}
        <a href={TELEGRAM_SUPPORT_URL} target="_blank" rel="noopener noreferrer" className="text-violet-300 underline decoration-violet-300/30 underline-offset-4 hover:decoration-violet-300">
          Telegram Support
        </a>
        . You'll also find the link in the footer of every page.
      </>
    ),
  },
]

function Item({ q, a, open, onToggle, i }) {
  const id = `faq-${i}`
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-btn`}
          className="group flex w-full items-center justify-between gap-6 py-6 text-left"
        >
          <span className={`text-base font-medium tracking-[-0.01em] transition-colors sm:text-lg ${open ? 'text-white' : 'text-soft group-hover:text-white'}`}>
            {q}
          </span>
          <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${open ? 'rotate-45 border-violet-400/50 bg-violet-500/10' : 'border-line-strong group-hover:border-white/25'}`}>
            <Plus className="h-4 w-4 text-white" />
          </span>
        </button>
      </h3>
      <motion.div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        aria-hidden={!open}
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
        style={open ? undefined : { height: 0, opacity: 0 }}
      >
        <p className="max-w-2xl pb-6 pr-12 text-[15px] leading-relaxed text-muted">{a}</p>
      </motion.div>
    </div>
  )
}

export default function FAQ() {
  const [open, setOpen] = useState(0)
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id="faq-title"
            align="left"
            eyebrow="FAQ"
            title="Questions, answered"
            description="Everything you need to know before you get started."
          />
        </div>
        <Reveal>
          <div className="border-t border-line">
            {FAQS.map((f, i) => (
              <Item key={f.q} {...f} i={i} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
