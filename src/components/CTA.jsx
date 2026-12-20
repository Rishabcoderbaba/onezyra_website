import { ArrowUpRight, Send } from 'lucide-react'
import Button from './ui/Button'
import Reveal from './ui/Reveal'
import { PAYLOADS } from '../config/site'
import { telegramLink } from '../lib/telegram'

export default function CTA() {
  return (
    <section aria-labelledby="cta-title" className="relative pb-24 sm:pb-32">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line-strong bg-surface px-6 py-16 text-center sm:px-12 sm:py-20">
            <div aria-hidden="true" className="bg-grid absolute inset-0 opacity-60" style={{ maskImage: 'radial-gradient(ellipse 60% 70% at 50% 100%, #000 20%, transparent 70%)', WebkitMaskImage: 'radial-gradient(ellipse 60% 70% at 50% 100%, #000 20%, transparent 70%)' }} />
            <div aria-hidden="true" className="absolute -bottom-40 left-1/2 h-80 w-[46rem] -translate-x-1/2 rounded-full bg-violet-600/25 blur-[100px]" />
            <div aria-hidden="true" className="hairline-top absolute inset-x-16 top-0 h-px" />
            <div className="relative">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-line-strong bg-white/[0.04]">
                <Send className="h-5 w-5 text-violet-200" />
              </span>
              <h2 id="cta-title" className="mx-auto mt-6 max-w-xl text-3xl font-semibold tracking-[-0.035em] text-white sm:text-5xl sm:leading-[1.05]">
                Contact &amp; <span className="text-gradient">support</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[15px] text-muted sm:text-base">
                Questions about ONEZYRA or any of our services? Message us on our official Telegram bot.
              </p>
              <div className="mt-9 flex justify-center">
                <Button href={telegramLink(PAYLOADS.getStarted)} external variant="violet" size="lg">
                  Open Telegram Bot
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
